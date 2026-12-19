import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  MessageSquare,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TREATMENTS } from '../data/clinicData';
import type { VoiceBookingPrefill } from '../types/booking';
import { EDITORIAL_EASE, MOBILE_SPRING } from './SectionReveal';
import VoiceWaveform, { WAVE_BAR_COUNT, type WaveformMode } from './VoiceWaveform';

interface SuggestedAction {
  label: string;
  path: string;
  treatmentSlug?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  actions?: SuggestedAction[];
  followUps?: string[];
  viaVoice?: boolean;
  booking?: VoiceBookingPrefill;
}

type VoiceState = 'idle' | 'connecting' | 'listening' | 'synthesizing' | 'speaking';
type ConciergeLanguage = 'en' | 'ta';

interface SKSageConciergeChatProps {
  currentPath: string;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: () => void;
  onVoiceBookingReady?: (booking: VoiceBookingPrefill) => void;
}

function getWelcomeMessage(lang: ConciergeLanguage): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text:
      lang === 'ta'
        ? 'வணக்கம்! Sage Hair and Skin Clinic-க்கு வரவேற்கிறோம். Hair & skin treatments, protocol விவரங்கள் மற்றும் free consultation booking பற்றி தமிழிலோ English-லேயோ அழைத்து கேளுங்கள்.'
        : 'Welcome to Sage Hair and Skin Clinic. Tap Voice for a live English call or ask about our treatments & consultation booking.',
  };
}

const DEFAULT_WAVE_LEVELS = Array.from({ length: WAVE_BAR_COUNT }, (_, i) => {
  const centerDist = Math.abs(i - (WAVE_BAR_COUNT - 1) / 2);
  return Math.max(0.16, 0.42 - centerDist * 0.025);
});

function getStarterPromptsForPath(currentPath: string, lang: ConciergeLanguage): string[] {
  if (lang === 'ta') {
    if (currentPath === '/hair-studio') {
      return [
        'Hair Patch & PRP treatment விவரம் என்ன?',
        'Silk-Base Wig vs Topper எது best?',
        'Free Hair Consultation book செய்ய வேண்டும்',
      ];
    }
    if (currentPath === '/skin-clinic') {
      return [
        'HydraFacial MD & Laser session விவரம்?',
        'Pigmentation & scar-க்கு best treatment?',
        'Free Skin Consultation book செய்ய வேண்டும்',
      ];
    }
    return [
      'Hair Patch, Systems & PRP விவரம் என்ன?',
      'Skin glow & laser treatments எவை?',
      'Chennai / Coimbatore branch Free Consult book',
    ];
  }

  if (currentPath.startsWith('/treatments/')) {
    const slug = currentPath.slice('/treatments/'.length);
    const treatment = TREATMENTS.find((t) => t.slug === slug);
    if (treatment) {
      return [
        `Session time & downtime for ${treatment.name}?`,
        `Who is ${treatment.name} ideal for?`,
        `Book a free consult for ${treatment.name}`,
      ];
    }
  }

  if (currentPath === '/hair-studio') {
    return [
      'Compare Silk-Base Wigs vs Swiss-Lace Toppers',
      'PRP & Hair Infusion session time & timeline',
      'Book a free Hair Studio consultation',
    ];
  }

  if (currentPath === '/skin-clinic') {
    return [
      'HydraFacial MD vs Chemical Peel—session & downtime?',
      'Best clinical treatment for pigmentation or scars?',
      'Book a free Skin Clinic consultation',
    ];
  }

  return [
    'Compare Hair Patch, Systems & PRP options',
    'Which facial or laser treatment fits my skin?',
    'Book a free consult in Chennai or Coimbatore',
  ];
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function downsampleToInt16Pcm(input: Float32Array, inputSampleRate: number): Int16Array {
  const targetRate = 16000;
  if (inputSampleRate <= targetRate) {
    const out = new Int16Array(input.length);
    for (let i = 0; i < input.length; i += 1) {
      const clamped = Math.max(-1, Math.min(1, input[i]));
      out[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
    }
    return out;
  }

  const ratio = inputSampleRate / targetRate;
  const newLength = Math.max(1, Math.round(input.length / ratio));
  const result = new Int16Array(newLength);
  let offsetResult = 0;
  let offsetBuffer = 0;

  while (offsetResult < result.length) {
    const nextOffsetBuffer = Math.min(input.length, Math.round((offsetResult + 1) * ratio));
    let accum = 0;
    let count = 0;
    for (let i = offsetBuffer; i < nextOffsetBuffer; i += 1) {
      accum += input[i];
      count += 1;
    }
    const sample = count > 0 ? accum / count : 0;
    const clamped = Math.max(-1, Math.min(1, sample));
    result[offsetResult] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
    offsetResult += 1;
    offsetBuffer = nextOffsetBuffer;
  }

  return result;
}

function int16ToBase64(pcm16: Int16Array): string {
  const bytes = new Uint8Array(pcm16.buffer, pcm16.byteOffset, pcm16.byteLength);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return window.btoa(binary);
}

function decodePcm24kToAudioBuffer(ctx: AudioContext, base64: string): AudioBuffer {
  const buffer = base64ToArrayBuffer(base64);
  const view = new DataView(buffer);
  const sampleCount = Math.floor(buffer.byteLength / 2);
  const audioBuffer = ctx.createBuffer(1, sampleCount, 24000);
  const channelData = audioBuffer.getChannelData(0);

  for (let i = 0; i < sampleCount; i += 1) {
    channelData[i] = view.getInt16(i * 2, true) / 32768;
  }
  return audioBuffer;
}

function mergeTranscriptDelta(existing: string, incoming: string): string {
  if (!existing) return incoming.trimStart();
  if (!incoming) return existing;
  const startsWithSpace = /^\s/.test(incoming);
  const endsWithSpace = /\s$/.test(existing);
  const startsWithPunct = /^[.,!?;:'")\]}]/.test(incoming);
  if (startsWithSpace || endsWithSpace || startsWithPunct) {
    return `${existing}${incoming}`;
  }
  return `${existing} ${incoming}`;
}

function formatCallDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export default function SKSageConciergeChat({
  currentPath,
  onNavigate,
  onOpenQuickBooking,
  onVoiceBookingReady,
}: SKSageConciergeChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [preferredLanguage, setPreferredLanguage] = useState<ConciergeLanguage>('en');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [getWelcomeMessage('en')]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [callSeconds, setCallSeconds] = useState(0);
  const [userWaveLevels, setUserWaveLevels] = useState<number[]>(DEFAULT_WAVE_LEVELS);
  const [aiWaveLevels, setAiWaveLevels] = useState<number[]>(DEFAULT_WAVE_LEVELS);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Refs to avoid stale closures inside audio & WebSocket callbacks
  const preferredLanguageRef = useRef<ConciergeLanguage>('en');
  const onVoiceBookingReadyRef = useRef(onVoiceBookingReady);
  onVoiceBookingReadyRef.current = onVoiceBookingReady;
  const messagesRef = useRef<ChatMessage[]>(messages);
  messagesRef.current = messages;
  const latestPartialBookingRef = useRef<Partial<VoiceBookingPrefill> | null>(null);
  const voiceBookingCompletedRef = useRef(false);
  const voiceFallbackTriggeredRef = useRef(false);
  const liveAiTurnBufferRef = useRef('');
  const callActiveRef = useRef(false);
  const isMutedRef = useRef(false);
  const wsRef = useRef<WebSocket | null>(null);
  const callTimerRef = useRef<number | null>(null);

  const liveInputCtxRef = useRef<AudioContext | null>(null);
  const liveMediaStreamRef = useRef<MediaStream | null>(null);
  const liveProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const liveInputSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const liveMuteGainRef = useRef<GainNode | null>(null);
  const liveInputAnalyserRef = useRef<AnalyserNode | null>(null);

  const liveOutputCtxRef = useRef<AudioContext | null>(null);
  const liveOutputAnalyserRef = useRef<AnalyserNode | null>(null);
  const liveActiveSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextPlayTimeRef = useRef<number>(0);
  const waveRafRef = useRef<number | null>(null);

  const userWaveSmoothRef = useRef<number[]>(DEFAULT_WAVE_LEVELS);
  const aiWaveSmoothRef = useRef<number[]>(DEFAULT_WAVE_LEVELS);
  const liveUserMsgIdRef = useRef<string | null>(null);
  const liveAiMsgIdRef = useRef<string | null>(null);

  // Single-message TTS playback refs ("Listen" button on text chat bubbles)
  const ttsCtxRef = useRef<AudioContext | null>(null);
  const ttsSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const ttsFallbackAudioRef = useRef<HTMLAudioElement | null>(null);
  const ttsRafRef = useRef<number | null>(null);
  const ttsAbortRef = useRef<AbortController | null>(null);

  const starterPrompts = useMemo(
    () => getStarterPromptsForPath(currentPath, preferredLanguage),
    [currentPath, preferredLanguage]
  );

  const handleLanguageChange = (nextLang: ConciergeLanguage) => {
    if (nextLang === preferredLanguageRef.current) return;
    preferredLanguageRef.current = nextLang;
    setPreferredLanguage(nextLang);
    setMessages((prev) =>
      prev.map((msg) => (msg.id === 'welcome' ? getWelcomeMessage(nextLang) : msg))
    );
    if (callActiveRef.current) {
      // Reconnect Live session so the new strict language systemInstruction takes immediate effect
      endVoiceCall();
      window.setTimeout(() => {
        void startVoiceCall();
      }, 180);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen, voiceState, isCallActive]);

  const stopTtsPlayback = useCallback(() => {
    if (ttsAbortRef.current) {
      ttsAbortRef.current.abort();
      ttsAbortRef.current = null;
    }
    if (ttsRafRef.current !== null) {
      cancelAnimationFrame(ttsRafRef.current);
      ttsRafRef.current = null;
    }
    if (ttsSourceRef.current) {
      try {
        ttsSourceRef.current.onended = null;
        ttsSourceRef.current.stop();
        ttsSourceRef.current.disconnect();
      } catch {
        // Ignore already stopped source
      }
      ttsSourceRef.current = null;
    }
    if (ttsFallbackAudioRef.current) {
      try {
        ttsFallbackAudioRef.current.pause();
        ttsFallbackAudioRef.current.src = '';
      } catch {
        // Ignore
      }
      ttsFallbackAudioRef.current = null;
    }

    setSpeakingMessageId(null);
    aiWaveSmoothRef.current = DEFAULT_WAVE_LEVELS;
    setAiWaveLevels(DEFAULT_WAVE_LEVELS);
    if (!callActiveRef.current) {
      setVoiceState((prev) =>
        prev === 'speaking' || prev === 'synthesizing' ? 'idle' : prev
      );
    }
  }, []);

  const clearScheduledLiveAudio = useCallback(() => {
    liveActiveSourcesRef.current.forEach((src) => {
      try {
        src.onended = null;
        src.stop();
        src.disconnect();
      } catch {
        // Ignore stopped node
      }
    });
    liveActiveSourcesRef.current.clear();
    nextPlayTimeRef.current = 0;
  }, []);

  const endVoiceCall = useCallback(() => {
    callActiveRef.current = false;
    isMutedRef.current = false;
    setIsCallActive(false);
    setIsMuted(false);
    setCallSeconds(0);
    setVoiceState('idle');
    liveUserMsgIdRef.current = null;
    liveAiMsgIdRef.current = null;

    if (callTimerRef.current !== null) {
      window.clearInterval(callTimerRef.current);
      callTimerRef.current = null;
    }

    if (waveRafRef.current !== null) {
      cancelAnimationFrame(waveRafRef.current);
      waveRafRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.onopen = null;
        wsRef.current.onmessage = null;
        wsRef.current.onerror = null;
        wsRef.current.onclose = null;
        wsRef.current.close();
      } catch {
        // Ignore
      }
      wsRef.current = null;
    }

    clearScheduledLiveAudio();

    if (liveProcessorRef.current) {
      try {
        liveProcessorRef.current.onaudioprocess = null;
        liveProcessorRef.current.disconnect();
      } catch {
        // Ignore
      }
      liveProcessorRef.current = null;
    }

    if (liveInputSourceRef.current) {
      try {
        liveInputSourceRef.current.disconnect();
      } catch {
        // Ignore
      }
      liveInputSourceRef.current = null;
    }

    if (liveMuteGainRef.current) {
      try {
        liveMuteGainRef.current.disconnect();
      } catch {
        // Ignore
      }
      liveMuteGainRef.current = null;
    }

    liveInputAnalyserRef.current = null;
    liveOutputAnalyserRef.current = null;

    if (liveMediaStreamRef.current) {
      liveMediaStreamRef.current.getTracks().forEach((track) => track.stop());
      liveMediaStreamRef.current = null;
    }

    if (liveInputCtxRef.current && liveInputCtxRef.current.state !== 'closed') {
      void liveInputCtxRef.current.close().catch(() => {});
      liveInputCtxRef.current = null;
    }

    if (liveOutputCtxRef.current && liveOutputCtxRef.current.state !== 'closed') {
      void liveOutputCtxRef.current.close().catch(() => {});
      liveOutputCtxRef.current = null;
    }

    userWaveSmoothRef.current = DEFAULT_WAVE_LEVELS;
    aiWaveSmoothRef.current = DEFAULT_WAVE_LEVELS;
    setUserWaveLevels(DEFAULT_WAVE_LEVELS);
    setAiWaveLevels(DEFAULT_WAVE_LEVELS);
  }, [clearScheduledLiveAudio]);

  useEffect(() => {
    return () => {
      endVoiceCall();
      stopTtsPlayback();
      if (ttsCtxRef.current && ttsCtxRef.current.state !== 'closed') {
        void ttsCtxRef.current.close().catch(() => {});
      }
    };
  }, [endVoiceCall, stopTtsPlayback]);

  const schedulePcmChunk = useCallback(
    (base64Audio: string) => {
      const ctx = liveOutputCtxRef.current;
      const analyser = liveOutputAnalyserRef.current;
      if (!ctx || !analyser || !callActiveRef.current) return;

      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }

      try {
        const audioBuffer = decodePcm24kToAudioBuffer(ctx, base64Audio);
        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(analyser);

        const startTime = Math.max(ctx.currentTime + 0.015, nextPlayTimeRef.current);
        nextPlayTimeRef.current = startTime + audioBuffer.duration;

        liveActiveSourcesRef.current.add(source);
        setVoiceState('speaking');

        source.onended = () => {
          liveActiveSourcesRef.current.delete(source);
          if (liveActiveSourcesRef.current.size === 0 && callActiveRef.current) {
            setVoiceState('listening');
          }
        };

        source.start(startTime);
      } catch {
        // Ignore malformed frame
      }
    },
    []
  );

  const appendLiveTranscript = useCallback((speaker: 'user' | 'assistant', chunk: string) => {
    const clean = chunk;
    if (!clean.trim()) return;

    if (speaker === 'user') {
      liveAiMsgIdRef.current = null;
      const existingId = liveUserMsgIdRef.current;
      if (!existingId) {
        const newId = `live-user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        liveUserMsgIdRef.current = newId;
        setMessages((prev) => [
          ...prev,
          { id: newId, role: 'user', text: clean.trimStart(), viaVoice: true },
        ]);
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === existingId ? { ...m, text: mergeTranscriptDelta(m.text, clean) } : m
          )
        );
      }
    } else {
      liveUserMsgIdRef.current = null;
      const existingId = liveAiMsgIdRef.current;
      if (!existingId) {
        const newId = `live-ai-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        liveAiMsgIdRef.current = newId;
        setMessages((prev) => [
          ...prev,
          { id: newId, role: 'assistant', text: clean.trimStart(), viaVoice: true },
        ]);
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === existingId ? { ...m, text: mergeTranscriptDelta(m.text, clean) } : m
          )
        );
      }
    }
  }, []);

  const startLiveWaveLoop = useCallback(() => {
    let lastEmit = 0;
    const freqInput = new Uint8Array(32);
    const freqOutput = new Uint8Array(32);

    const tick = (ts: number) => {
      if (!callActiveRef.current) return;

      if (ts - lastEmit >= 36) {
        lastEmit = ts;

        const inAnalyser = liveInputAnalyserRef.current;
        if (inAnalyser && !isMutedRef.current) {
          inAnalyser.getByteFrequencyData(freqInput);
          const prevIn = userWaveSmoothRef.current;
          const nextIn: number[] = [];
          for (let i = 0; i < WAVE_BAR_COUNT; i += 1) {
            const offset = Math.floor(Math.abs(i - (WAVE_BAR_COUNT - 1) / 2) * 1.1);
            const val = freqInput[Math.min(offset + 1, freqInput.length - 1)] || 0;
            const target = Math.max(0.14, Math.min(1, val / 155));
            nextIn.push(prevIn[i] * 0.42 + target * 0.58);
          }
          userWaveSmoothRef.current = nextIn;
          setUserWaveLevels(nextIn);
        } else {
          userWaveSmoothRef.current = DEFAULT_WAVE_LEVELS;
          setUserWaveLevels(DEFAULT_WAVE_LEVELS);
        }

        const outAnalyser = liveOutputAnalyserRef.current;
        if (outAnalyser && liveActiveSourcesRef.current.size > 0) {
          outAnalyser.getByteFrequencyData(freqOutput);
          const prevOut = aiWaveSmoothRef.current;
          const nextOut: number[] = [];
          for (let i = 0; i < WAVE_BAR_COUNT; i += 1) {
            const offset = Math.floor(Math.abs(i - (WAVE_BAR_COUNT - 1) / 2) * 1.1);
            const val = freqOutput[Math.min(offset + 1, freqOutput.length - 1)] || 0;
            const target = Math.max(0.14, Math.min(1, val / 170));
            nextOut.push(prevOut[i] * 0.42 + target * 0.58);
          }
          aiWaveSmoothRef.current = nextOut;
          setAiWaveLevels(nextOut);
        }
      }

      waveRafRef.current = requestAnimationFrame(tick);
    };

    waveRafRef.current = requestAnimationFrame(tick);
  }, []);

  const recoverAndRedirectToContact = useCallback(
    async (
      reason: string,
      missingFields?: string[],
      partialOverride?: Partial<VoiceBookingPrefill>
    ) => {
      let recovered: VoiceBookingPrefill = {
        bookingRef:
          partialOverride?.bookingRef ||
          latestPartialBookingRef.current?.bookingRef ||
          `SG-${Math.floor(1000 + Math.random() * 9000)}`,
        patientName:
          partialOverride?.patientName || latestPartialBookingRef.current?.patientName || '',
        phone: partialOverride?.phone || latestPartialBookingRef.current?.phone || '',
        service:
          partialOverride?.service ||
          latestPartialBookingRef.current?.service ||
          'Free Private Consultation',
        branch:
          partialOverride?.branch || latestPartialBookingRef.current?.branch || 'Anna Nagar',
        preferredTime:
          partialOverride?.preferredTime ||
          latestPartialBookingRef.current?.preferredTime ||
          'Tomorrow Morning',
        preferredDate:
          partialOverride?.preferredDate || latestPartialBookingRef.current?.preferredDate,
        email: partialOverride?.email || latestPartialBookingRef.current?.email,
        notes: partialOverride?.notes || latestPartialBookingRef.current?.notes,
        errorMessage: reason,
        missingFields,
      };

      // Enrich missing fields from the live voice conversation transcript via /api/voice/extract-booking
      const transcript = messagesRef.current
        .filter((m) => m.id !== 'welcome' && m.text.trim().length > 0)
        .map((m) => ({ role: m.role, text: m.text }));

      if (transcript.length > 0) {
        try {
          const res = await fetch('/api/voice/extract-booking', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ transcript }),
          });
          if (res.ok) {
            const data = (await res.json()) as { booking?: Partial<VoiceBookingPrefill> };
            if (data.booking) {
              recovered = {
                ...recovered,
                patientName: recovered.patientName || data.booking.patientName || '',
                phone: recovered.phone || data.booking.phone || '',
                service:
                  recovered.service !== 'Free Private Consultation'
                    ? recovered.service
                    : data.booking.service || 'Free Private Consultation',
                branch: data.booking.branch || recovered.branch,
                preferredTime: data.booking.preferredTime || recovered.preferredTime,
                preferredDate: recovered.preferredDate || data.booking.preferredDate,
                email: recovered.email || data.booking.email,
                notes: recovered.notes || data.booking.notes,
              };
            }
          }
        } catch {
          // Proceed with partial booking data if transcript extraction fails
        }
      }

      setErrorMsg(reason);
      onVoiceBookingReadyRef.current?.(recovered);
      window.setTimeout(() => {
        setIsOpen(false);
      }, 950);
    },
    []
  );

  const startVoiceCall = useCallback(async () => {
    if (callActiveRef.current) return;

    stopTtsPlayback();
    setErrorMsg(null);
    setIsOpen(true);
    latestPartialBookingRef.current = null;
    voiceBookingCompletedRef.current = false;
    voiceFallbackTriggeredRef.current = false;
    liveAiTurnBufferRef.current = '';

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg('Live voice calls require microphone access in a supported browser.');
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioCtx) {
      setErrorMsg('AudioContext is not supported in this browser.');
      return;
    }

    callActiveRef.current = true;
    isMutedRef.current = false;
    setIsCallActive(true);
    setIsMuted(false);
    setCallSeconds(0);
    setVoiceState('connecting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      if (!callActiveRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      liveMediaStreamRef.current = stream;

      // Output AudioContext locked to 24kHz for Gemini Live Audio playback
      const outputCtx = new AudioCtx({ sampleRate: 24000 });
      if (outputCtx.state === 'suspended') {
        await outputCtx.resume();
      }
      const outAnalyser = outputCtx.createAnalyser();
      outAnalyser.fftSize = 64;
      outAnalyser.smoothingTimeConstant = 0.72;
      outAnalyser.connect(outputCtx.destination);

      liveOutputCtxRef.current = outputCtx;
      liveOutputAnalyserRef.current = outAnalyser;
      nextPlayTimeRef.current = 0;

      // Input AudioContext targeting 16kHz (with downsampling fallback if OS enforces 44.1/48kHz)
      const inputCtx = new AudioCtx({ sampleRate: 16000 });
      if (inputCtx.state === 'suspended') {
        await inputCtx.resume();
      }
      liveInputCtxRef.current = inputCtx;

      const micSource = inputCtx.createMediaStreamSource(stream);
      liveInputSourceRef.current = micSource;

      const inAnalyser = inputCtx.createAnalyser();
      inAnalyser.fftSize = 64;
      inAnalyser.smoothingTimeConstant = 0.65;
      liveInputAnalyserRef.current = inAnalyser;

      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      liveProcessorRef.current = processor;

      // Route ScriptProcessor through zero-gain sink so onaudioprocess fires cleanly without feedback
      const muteSink = inputCtx.createGain();
      muteSink.gain.value = 0;
      liveMuteGainRef.current = muteSink;

      micSource.connect(inAnalyser);
      inAnalyser.connect(processor);
      processor.connect(muteSink);
      muteSink.connect(inputCtx.destination);

      // Connect WebSocket bridge to /api/voice/live
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/api/voice/live?lang=${preferredLanguageRef.current}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      processor.onaudioprocess = (event) => {
        if (
          !callActiveRef.current ||
          isMutedRef.current ||
          !wsRef.current ||
          wsRef.current.readyState !== WebSocket.OPEN
        ) {
          return;
        }
        const floatData = event.inputBuffer.getChannelData(0);
        const pcm16 = downsampleToInt16Pcm(floatData, inputCtx.sampleRate);
        const base64Audio = int16ToBase64(pcm16);
        wsRef.current.send(JSON.stringify({ audio: base64Audio }));
      };

      ws.onopen = () => {
        if (!callActiveRef.current) return;
        setVoiceState('listening');
        callTimerRef.current = window.setInterval(() => {
          setCallSeconds((prev) => prev + 1);
        }, 1000);
        startLiveWaveLoop();
      };

      ws.onmessage = (event) => {
        if (!callActiveRef.current) return;
        let msg: {
          type?: string;
          data?: string;
          text?: string;
          message?: string;
          error?: string;
          missingFields?: string[];
          missingLabels?: string[];
          booking?: VoiceBookingPrefill;
          partialBooking?: Partial<VoiceBookingPrefill>;
        };
        try {
          msg = JSON.parse(event.data as string) as typeof msg;
        } catch {
          return;
        }

        if (msg.type === 'ready') {
          setVoiceState((prev) => (prev === 'connecting' ? 'listening' : prev));
        } else if (msg.type === 'audio' && msg.data) {
          schedulePcmChunk(msg.data);
        } else if (msg.type === 'inputTranscript' && msg.text) {
          liveAiTurnBufferRef.current = '';
          appendLiveTranscript('user', msg.text);
        } else if (msg.type === 'outputTranscript' && msg.text) {
          appendLiveTranscript('assistant', msg.text);
          liveAiTurnBufferRef.current = `${liveAiTurnBufferRef.current} ${msg.text}`.trim();
          const spokenLower = liveAiTurnBufferRef.current.toLowerCase();
          const looksLikeBookingFailure =
            !voiceBookingCompletedRef.current &&
            !voiceFallbackTriggeredRef.current &&
            (spokenLower.includes('system error') ||
              spokenLower.includes('unable to complete') ||
              spokenLower.includes('error completing') ||
              spokenLower.includes('error booking') ||
              /\bref\d{3,}\b/i.test(spokenLower));
          if (looksLikeBookingFailure) {
            voiceFallbackTriggeredRef.current = true;
            void recoverAndRedirectToContact(
              'Voice booking hit an automated tool issue. Redirecting to the Appointment Page with your captured details so you can submit right away.'
            );
          }
        } else if (msg.type === 'bookingConfirmed' && msg.booking) {
          const confirmed = msg.booking;
          voiceBookingCompletedRef.current = true;
          liveAiMsgIdRef.current = null;
          setErrorMsg(null);
          setMessages((prev) => [
            ...prev,
            {
              id: `booking-${confirmed.bookingRef}-${Date.now()}`,
              role: 'assistant',
              text: `Opening the Contact booking page with your pre-filled details for Sage Hair and Skin Clinic.`,
              viaVoice: true,
              booking: confirmed,
            },
          ]);
          onVoiceBookingReadyRef.current?.(confirmed);
          window.setTimeout(() => {
            setIsOpen(false);
          }, 950);
        } else if (msg.type === 'bookingPartial') {
          if (msg.partialBooking) {
            latestPartialBookingRef.current = msg.partialBooking;
          }
          if (msg.message) {
            setErrorMsg(
              `${msg.message} Speak the missing info or tap Open Appointment Page below to complete it.`
            );
          }
        } else if (msg.type === 'bookingError') {
          const detail =
            msg.error ||
            msg.message ||
            'Voice booking encountered an error. Opening Appointment Page with your details.';
          voiceFallbackTriggeredRef.current = true;
          void recoverAndRedirectToContact(detail, msg.missingFields, msg.partialBooking);
        } else if (msg.type === 'interrupted') {
          clearScheduledLiveAudio();
          setVoiceState('listening');
        } else if (msg.type === 'turnComplete') {
          liveAiMsgIdRef.current = null;
          liveAiTurnBufferRef.current = '';
        } else if (msg.type === 'error') {
          const detail = msg.message || 'Voice call disconnected. Please try calling again.';
          setErrorMsg(detail);
          endVoiceCall();
        } else if (msg.type === 'closed') {
          endVoiceCall();
        }
      };

      ws.onerror = () => {
        if (!callActiveRef.current) return;
        setErrorMsg('Unable to connect the live voice call right now. Please try again.');
        endVoiceCall();
      };

      ws.onclose = () => {
        if (callActiveRef.current) {
          endVoiceCall();
        }
      };
    } catch (err) {
      endVoiceCall();
      const message =
        err instanceof DOMException && err.name === 'NotAllowedError'
          ? 'Microphone access was blocked. Allow microphone permission in your browser bar for live voice calls.'
          : 'Could not start microphone for live call. Please check your device settings or type your question.';
      setErrorMsg(message);
    }
  }, [
    appendLiveTranscript,
    clearScheduledLiveAudio,
    endVoiceCall,
    recoverAndRedirectToContact,
    schedulePcmChunk,
    startLiveWaveLoop,
    stopTtsPlayback,
  ]);

  const toggleMute = () => {
    const next = !isMutedRef.current;
    isMutedRef.current = next;
    setIsMuted(next);
  };

  // Single-message "Listen" playback for text chat bubbles
  const speakMessage = useCallback(
    async (messageId: string, rawText: string) => {
      if (!rawText.trim() || callActiveRef.current) return;
      stopTtsPlayback();

      const controller = new AbortController();
      ttsAbortRef.current = controller;
      setSpeakingMessageId(messageId);
      setVoiceState('synthesizing');
      setErrorMsg(null);

      try {
        const res = await fetch('/api/voice/speak', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({ text: rawText }),
        });

        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };

        if (!res.ok || !data.audioBase64) {
          throw new Error(data.error || 'Unable to play voice reply right now.');
        }

        if (controller.signal.aborted) return;

        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

        if (AudioCtx) {
          try {
            if (!ttsCtxRef.current || ttsCtxRef.current.state === 'closed') {
              ttsCtxRef.current = new AudioCtx();
            }
            const ctx = ttsCtxRef.current;
            if (ctx.state === 'suspended') {
              await ctx.resume();
            }

            const arrayBuffer = base64ToArrayBuffer(data.audioBase64);
            const audioBuffer = await ctx.decodeAudioData(arrayBuffer.slice(0));
            if (controller.signal.aborted) return;

            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;

            const analyser = ctx.createAnalyser();
            analyser.fftSize = 64;
            analyser.smoothingTimeConstant = 0.72;

            source.connect(analyser);
            analyser.connect(ctx.destination);
            ttsSourceRef.current = source;

            const freqData = new Uint8Array(analyser.frequencyBinCount);
            let lastEmit = 0;
            const sampleWave = (ts: number) => {
              analyser.getByteFrequencyData(freqData);
              if (ts - lastEmit >= 34) {
                lastEmit = ts;
                const prev = aiWaveSmoothRef.current;
                const next: number[] = [];
                for (let i = 0; i < WAVE_BAR_COUNT; i += 1) {
                  const mirrorIdx = Math.floor(
                    Math.abs(i - (WAVE_BAR_COUNT - 1) / 2) * 1.15
                  );
                  const val = freqData[Math.min(mirrorIdx + 1, freqData.length - 1)] || 0;
                  const target = Math.max(0.14, Math.min(1, val / 185));
                  next.push(prev[i] * 0.42 + target * 0.58);
                }
                aiWaveSmoothRef.current = next;
                setAiWaveLevels(next);
              }
              ttsRafRef.current = requestAnimationFrame(sampleWave);
            };

            setVoiceState('speaking');
            ttsRafRef.current = requestAnimationFrame(sampleWave);

            source.onended = () => {
              stopTtsPlayback();
            };

            source.start(0);
            return;
          } catch {
            // Fallback to HTML5 Audio element
          }
        }

        const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
        ttsFallbackAudioRef.current = audio;
        setVoiceState('speaking');
        audio.onended = () => stopTtsPlayback();
        audio.onerror = () => stopTtsPlayback();
        await audio.play();
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
        const message =
          err instanceof Error ? err.message : 'Could not synthesize voice playback.';
        setErrorMsg(message);
        setSpeakingMessageId(null);
        setVoiceState('idle');
      }
    },
    [stopTtsPlayback]
  );

  const sendMessage = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isLoading) return;

      stopTtsPlayback();

      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };

      const nextHistory = [...messages, userMessage];
      setMessages(nextHistory);
      setInput('');
      setErrorMsg(null);
      setIsLoading(true);

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            currentPath,
            preferredLanguage: preferredLanguageRef.current,
            messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          }),
        });

        const data = (await response.json()) as {
          reply?: string;
          suggestedActions?: SuggestedAction[];
          followUpPrompts?: string[];
          error?: string;
        };

        if (!response.ok || !data.reply) {
          throw new Error(data.error || 'Could not reach the Ask Sage desk right now.');
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: data.reply as string,
            actions: Array.isArray(data.suggestedActions) ? data.suggestedActions : [],
            followUps: Array.isArray(data.followUpPrompts) ? data.followUpPrompts : [],
          },
        ]);

        setIsLoading(false);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Something went wrong. Please try again.';
        setErrorMsg(message);
        setIsLoading(false);
      }
    },
    [currentPath, isLoading, messages, stopTtsPlayback]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const hasUserInteracted = messages.some((m) => m.role === 'user');
  const lastMessageId = messages[messages.length - 1]?.id;
  const isAiSpeaking = voiceState === 'speaking' || voiceState === 'synthesizing';
  const isWaveformActive = isCallActive || isLoading || isAiSpeaking;

  const waveformMode: WaveformMode =
    voiceState === 'connecting' || isLoading
      ? 'responding'
      : voiceState === 'synthesizing'
        ? 'synthesizing'
        : voiceState === 'speaking'
          ? 'speaking'
          : 'listening';

  const activeWaveLevels =
    voiceState === 'speaking' ? aiWaveLevels : userWaveLevels;

  const headerSubtitle =
    voiceState === 'connecting'
      ? 'Connecting live voice call...'
      : isCallActive
        ? isMuted
          ? `Call Muted · ${formatCallDuration(callSeconds)}`
          : isAiSpeaking
            ? `Sage Speaking · ${formatCallDuration(callSeconds)}`
            : preferredLanguage === 'ta'
              ? `Live தமிழ் Call · ${formatCallDuration(callSeconds)}`
              : `Live English Call · ${formatCallDuration(callSeconds)}`
        : isLoading
          ? 'Checking SKSage protocols...'
          : isAiSpeaking
            ? 'Sage is speaking...'
            : preferredLanguage === 'ta'
              ? 'Treatments & Booking · தமிழ்'
              : 'Treatments & Booking · English';

  return (
    <div className="fixed bottom-[5rem] right-3 md:bottom-6 md:right-6 z-50 flex flex-col items-end pb-[env(safe-area-inset-bottom)]">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="Ask Sage Studio Desk"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={MOBILE_SPRING}
            style={{ transformOrigin: 'bottom right' }}
            className="mb-3 w-[calc(100vw-1.5rem)] sm:w-[425px] h-[min(570px,calc(100dvh-9.5rem))] sm:h-[min(635px,80dvh)] bg-white/94 backdrop-blur-2xl backdrop-saturate-180 border border-black/[0.08] rounded-[28px] sm:rounded-[26px] shadow-[0_24px_64px_rgba(0,0,0,0.16)] flex flex-col overflow-hidden"
          >
            {/* iOS Top Sheet Grabber */}
            <div className="sm:hidden flex justify-center pt-2 pb-0.5 bg-[#F5F5F7]/85">
              <span aria-hidden="true" className="w-9 h-1 rounded-full bg-black/15" />
            </div>

            {/* Frosted iOS Sheet Header with Acoustic Halo */}
            <div className="px-3 sm:px-5 pt-2.5 pb-3 sm:py-4 bg-[#F5F5F7]/85 border-b border-black/[0.07] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="relative flex items-center justify-center shrink-0">
                  {isWaveformActive && (
                    <>
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.48], opacity: [0.45, 0] }}
                        transition={{ duration: 1.65, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-xl border border-[#4B5563]"
                      />
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.26], opacity: [0.55, 0] }}
                        transition={{
                          duration: 1.65,
                          delay: 0.45,
                          repeat: Infinity,
                          ease: 'easeOut',
                        }}
                        className="absolute inset-0 rounded-xl border border-[#4B5563]"
                      />
                    </>
                  )}
                  <div
                    className={`relative z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors ${
                      isWaveformActive
                        ? 'border-[#4B5563] bg-[#4B5563] text-white'
                        : 'border-black/[0.08] bg-white text-[#4B5563] shadow-[0_1px_4px_rgba(0,0,0,0.05)]'
                    }`}
                  >
                    {isAiSpeaking ? (
                      <div className="flex items-center gap-[2px] h-4" aria-hidden="true">
                        {[0, 1, 2].map((bar) => (
                          <motion.span
                            key={bar}
                            animate={{ height: ['35%', '95%', '40%'] }}
                            transition={{
                              duration: 0.55,
                              delay: bar * 0.14,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="w-[2.5px] rounded-full bg-white"
                          />
                        ))}
                      </div>
                    ) : isCallActive ? (
                      <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                    ) : (
                      <span className="font-display text-base sm:text-lg font-semibold leading-none">
                        S
                      </span>
                    )}
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-display text-base sm:text-[22px] font-semibold text-[#1D1D1F] leading-tight whitespace-nowrap">
                      Ask Sage
                    </h2>
                    {isCallActive && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#ECFDF3] border border-[#027A48]/20 text-[9px] font-semibold uppercase tracking-wider text-[#027A48] shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#12B76A] animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.06em] sm:tracking-[0.14em] uppercase text-[#4B5563] truncate">
                    {headerSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                {/* Compact iOS Segmented Language Toggle: EN / தமிழ் */}
                <div
                  role="group"
                  aria-label="Language preference"
                  className="h-8 sm:h-9 p-0.5 rounded-full bg-[#ECECF0] border border-black/[0.06] inline-flex items-center"
                >
                  <button
                    type="button"
                    onClick={() => handleLanguageChange('en')}
                    className={`h-6.5 sm:h-7 px-1.5 sm:px-2 rounded-full text-[10px] font-semibold tracking-wider transition-colors cursor-pointer ${
                      preferredLanguage === 'en'
                        ? 'bg-white text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLanguageChange('ta')}
                    className={`h-6.5 sm:h-7 px-1.5 sm:px-2 rounded-full text-[10px] font-semibold transition-colors cursor-pointer ${
                      preferredLanguage === 'ta'
                        ? 'bg-white text-[#4B5563] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>

                {isCallActive && (
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-pressed={isMuted}
                    aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                    title={isMuted ? 'Unmute' : 'Mute'}
                    className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full inline-flex items-center justify-center border transition-colors cursor-pointer ${
                      isMuted
                        ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white'
                        : 'bg-white border-black/[0.09] text-[#1D1D1F] hover:border-[#4B5563]/45'
                    }`}
                  >
                    {isMuted ? <MicOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Mic className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                  </button>
                )}

                {hasUserInteracted && !isCallActive && (
                  <button
                    type="button"
                    onClick={() => {
                      stopTtsPlayback();
                      setMessages([getWelcomeMessage(preferredLanguageRef.current)]);
                      setErrorMsg(null);
                    }}
                    aria-label="Reset conversation"
                    title="New conversation"
                    className="h-8 w-8 sm:h-9 sm:w-9 rounded-full inline-flex items-center justify-center bg-white border border-black/[0.09] hover:border-[#4B5563]/45 text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (isCallActive) endVoiceCall();
                    stopTtsPlayback();
                    setIsOpen(false);
                  }}
                  aria-label="Close Ask Sage"
                  title="Close"
                  className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white border border-black/[0.09] hover:border-[#4B5563]/45 text-[#1D1D1F] hover:text-[#4B5563] transition-colors cursor-pointer inline-flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>

            {/* Quiet Ceramic Message Canvas */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 overscroll-contain bg-white"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isLatestAssistant = !isUser && msg.id === lastMessageId;
                const isThisSpeaking = speakingMessageId === msg.id && isAiSpeaking;

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-2.5"
                  >
                    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[92%] px-4 py-3.5 text-sm leading-relaxed whitespace-pre-line ${
                          isUser
                            ? 'bg-[#1D1D1F] text-white rounded-2xl rounded-br-xs shadow-[0_2px_10px_rgba(29,29,31,0.12)]'
                            : 'bg-[#F5F5F7] border border-black/[0.06] text-[#1D1D1F] rounded-2xl rounded-tl-xs'
                        }`}
                      >
                        {!isUser ? (
                          <div className="flex items-center justify-between gap-3 mb-1.5">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                              {msg.viaVoice ? 'Sage Live Voice' : 'Sage Specialist Guidance'}
                            </span>

                            {!isCallActive && msg.id !== 'welcome' && (
                              <button
                                type="button"
                                onClick={() =>
                                  isThisSpeaking ? stopTtsPlayback() : void speakMessage(msg.id, msg.text)
                                }
                                aria-label={isThisSpeaking ? 'Stop speaking' : 'Listen to response'}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                                  isThisSpeaking
                                    ? 'bg-[#1D1D1F] text-white border border-[#1D1D1F]'
                                    : 'bg-white text-[#6E6E73] hover:text-[#1D1D1F] border border-black/[0.08]'
                                }`}
                              >
                                {isThisSpeaking ? (
                                  <>
                                    <VolumeX className="w-3 h-3" />
                                    <span>Stop</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="w-3 h-3 text-[#4B5563]" />
                                    <span>Listen</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        ) : (
                          msg.viaVoice && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F7]/75 mb-1">
                              <Mic className="w-2.5 h-2.5" />
                              <span>Voice</span>
                            </span>
                          )
                        )}

                        <p>{msg.text}</p>

                        {msg.booking && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-white border border-[#027A48]/20 shadow-[0_2px_10px_rgba(0,0,0,0.03)] space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#027A48]">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Consultation Booked</span>
                              </span>
                              <span className="text-[11px] font-semibold text-[#1D1D1F] bg-[#F5F5F7] px-2 py-0.5 rounded-full tabular-nums">
                                {msg.booking.bookingRef}
                              </span>
                            </div>
                            <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px] pt-1 border-t border-black/[0.06]">
                              <div>
                                <dt className="text-[#6E6E73]">Service</dt>
                                <dd className="font-medium text-[#1D1D1F] truncate">
                                  {msg.booking.service}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-[#6E6E73]">Studio</dt>
                                <dd className="font-medium text-[#1D1D1F] truncate">
                                  {msg.booking.branch}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-[#6E6E73]">Preferred Time</dt>
                                <dd className="font-medium text-[#1D1D1F] truncate">
                                  {msg.booking.preferredTime}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-[#6E6E73]">Patient</dt>
                                <dd className="font-medium text-[#1D1D1F] truncate">
                                  {msg.booking.patientName} · {msg.booking.phone}
                                </dd>
                              </div>
                            </dl>
                          </div>
                        )}

                        {!isUser && msg.actions && msg.actions.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-black/[0.07] flex flex-wrap gap-2">
                            {msg.actions.map((action) => (
                              <button
                                key={`${action.path}-${action.label}`}
                                type="button"
                                onClick={() => {
                                  if (isCallActive) endVoiceCall();
                                  stopTtsPlayback();
                                  setIsOpen(false);
                                  onNavigate(action.path, action.treatmentSlug);
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white border border-black/[0.08] text-[#1D1D1F] hover:bg-[#1D1D1F] hover:border-[#1D1D1F] hover:text-white rounded-full transition-colors cursor-pointer shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
                              >
                                <span>{action.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {isLatestAssistant &&
                      !isCallActive &&
                      hasUserInteracted &&
                      !isLoading &&
                      msg.followUps &&
                      msg.followUps.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pl-1">
                          {msg.followUps.map((followUp) => (
                            <button
                              key={followUp}
                              type="button"
                              onClick={() => void sendMessage(followUp)}
                              className="text-left text-xs px-3 py-2 bg-[#F5F5F7] border border-black/[0.07] hover:border-[#4B5563]/45 text-[#6E6E73] hover:text-[#1D1D1F] rounded-xl transition-colors cursor-pointer"
                            >
                              {followUp}
                            </button>
                          ))}
                        </div>
                      )}
                  </motion.div>
                );
              })}

              {!hasUserInteracted && !isCallActive && (
                <div className="pt-1 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E6E73]">
                    Popular Inquiries · Tap or Start Call
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {starterPrompts.map((prompt, idx) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="group w-full text-left text-xs px-3.5 py-2.5 bg-[#F5F5F7] border border-black/[0.06] hover:border-[#4B5563]/40 hover:bg-[#ECECF0]/70 text-[#1D1D1F] rounded-xl transition-colors flex items-center justify-between gap-2.5 cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="font-display text-sm font-semibold text-[#4B5563] tabular-nums shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="leading-snug">{prompt}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6E6E73] group-hover:text-[#4B5563] shrink-0 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="px-4 py-2.5 text-xs bg-[#F5F5F7] border border-black/[0.06] rounded-xl text-[#6E6E73] inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4B5563]" />
                    <span>Consulting Sage treatment &amp; studio protocols...</span>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="px-4 py-3 text-xs bg-[#FEF3F2] border border-[#B42318]/25 rounded-xl text-[#B42318] space-y-2"
                >
                  <p className="leading-relaxed">{errorMsg}</p>
                  <button
                    type="button"
                    onClick={() => {
                      void recoverAndRedirectToContact(errorMsg);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#1D1D1F] bg-white border border-black/[0.1] hover:border-[#4B5563]/50 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Open Appointment Page with Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#4B5563]" />
                  </button>
                </div>
              )}
            </div>

            {/* Subtle Pulsing Acoustic Waveform — Active During Live Call or Voice Playback */}
            <VoiceWaveform
              active={isWaveformActive}
              mode={waveformMode}
              levels={activeWaveLevels}
              recordingSeconds={isCallActive ? callSeconds : 0}
              onStopSpeaking={!isCallActive ? stopTtsPlayback : undefined}
            />

            {/* iOS Footer Controls: Phone-Call Dock During Call, Text Composer + Voice Button When Idle */}
            <div className="border-t border-black/[0.07] bg-[#F5F5F7]/90 p-3 sm:p-3.5 space-y-2.5">
              <AnimatePresence mode="wait">
                {isCallActive ? (
                  <motion.div
                    key="live-phone-call-dock"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                    className="space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-pressed={isMuted}
                        className={`min-h-[44px] px-4 py-2 rounded-full border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                          isMuted
                            ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white'
                            : 'bg-white border-black/[0.09] text-[#1D1D1F] hover:border-[#4B5563]/45'
                        }`}
                      >
                        {isMuted ? (
                          <>
                            <MicOff className="w-4 h-4" />
                            <span>Muted</span>
                          </>
                        ) : (
                          <>
                            <Mic className="w-4 h-4 text-[#4B5563]" />
                            <span>Mute</span>
                          </>
                        )}
                      </button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={endVoiceCall}
                        className="flex-1 min-h-[44px] px-5 py-2 rounded-full bg-[#D92D20] hover:bg-[#B42318] text-white text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-[0_6px_18px_rgba(217,45,32,0.28)]"
                      >
                        <PhoneOff className="w-4 h-4" />
                        <span>End Call</span>
                      </motion.button>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-1">
                      <span className="text-[11px] text-[#6E6E73]">
                        {preferredLanguage === 'ta'
                          ? 'Call-லேயே "Book consult" சொன்னா direct-ஆ book பண்ணலாம்'
                          : 'Say "Book consultation" to schedule directly on this call'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          void recoverAndRedirectToContact(
                            'Transferred your call details to the Appointment Page.'
                          );
                        }}
                        className="text-[11px] font-semibold text-[#4B5563] hover:text-[#1F2937] underline underline-offset-2 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Open Booking Page
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="text-and-voice-dock"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-2.5"
                  >
                    <form onSubmit={handleSubmit} className="flex items-stretch gap-2">
                      <label htmlFor="sksage-chat-input" className="sr-only">
                        Ask Sage a question
                      </label>
                      <textarea
                        id="sksage-chat-input"
                        rows={2}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={
                          preferredLanguage === 'ta'
                            ? 'சிகிச்சைகள், நேரம் அல்லது முன்பதிவு பற்றி கேளுங்கள்...'
                            : 'Ask about SKSage treatments, suites, or booking...'
                        }
                        disabled={isLoading}
                        className="flex-1 min-w-0 min-h-[50px] max-h-[92px] resize-none px-3.5 py-2.5 text-base sm:text-sm bg-white text-[#1D1D1F] placeholder:text-[#6E6E73]/70 border border-black/[0.08] rounded-xl focus:outline-none focus:border-[#4B5563]"
                      />

                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.96 }}
                        disabled={isLoading || !input.trim()}
                        aria-label="Send message"
                        className="min-h-[50px] px-4 rounded-xl inline-flex items-center justify-center gap-1.5 bg-[#1D1D1F] hover:bg-[#323236] disabled:bg-[#ECECF0] disabled:text-[#6E6E73] disabled:border disabled:border-black/[0.06] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                      >
                        <span>Send</span>
                        <Send className="w-3.5 h-3.5" />
                      </motion.button>
                    </form>

                    {/* Dedicated Separate Voice Call Button Row */}
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => void startVoiceCall()}
                        disabled={isLoading}
                        aria-label="Start Live Voice Call"
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F3F4F6] disabled:opacity-45 text-[#4B5563] border border-[#4B5563]/35 text-[11px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Voice Call</span>
                      </motion.button>

                      <button
                        type="button"
                        onClick={() => {
                          stopTtsPlayback();
                          setIsOpen(false);
                          if (onOpenQuickBooking) {
                            onOpenQuickBooking();
                          } else {
                            onNavigate('/contact');
                          }
                        }}
                        className="text-[11px] font-semibold text-[#4B5563] hover:text-[#1F2937] underline underline-offset-2 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Book Your Consultation
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Separate Floating Controls Stacked in Vertical Order: Voice Call on Top, Ask Sage Chat Below */}
      <div className="flex flex-col items-end gap-2.5">
        {!isOpen && (
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (callActiveRef.current) {
                setIsOpen(true);
              } else {
                void startVoiceCall();
              }
            }}
            aria-label={isCallActive ? 'Open active voice call controls' : 'Call Ask Sage Voice'}
            className="relative rounded-full bg-white/90 backdrop-blur-2xl backdrop-saturate-150 hover:bg-white text-[#1D1D1F] shadow-[0_8px_28px_rgba(0,0,0,0.12)] border border-black/[0.09] hover:border-[#4B5563]/45 min-h-[46px] px-3.5 sm:px-4 py-2 inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            {isWaveformActive && (
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-[#4B5563]/45 pointer-events-none"
              />
            )}
            <span className="w-7 h-7 rounded-full bg-[#1D1D1F] text-white inline-flex items-center justify-center shrink-0">
              <Phone className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#1D1D1F]">
              {isCallActive ? 'On Call' : 'Voice'}
            </span>
          </motion.button>
        )}

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (isOpen && isCallActive) {
              endVoiceCall();
            }
            setIsOpen((prev) => !prev);
          }}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close Ask Sage' : 'Open Ask Sage Chat'}
          className={`relative rounded-full bg-[#1D1D1F]/92 backdrop-blur-2xl hover:bg-[#1D1D1F] text-white shadow-[0_12px_32px_rgba(0,0,0,0.2)] border border-white/15 inline-flex items-center justify-center transition-colors duration-150 cursor-pointer whitespace-nowrap ${
            isOpen ? 'w-12 h-12' : 'group min-h-[48px] pl-2.5 pr-4 py-2 gap-2.5'
          }`}
        >
          {!isOpen && (isAiSpeaking || isCallActive) && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0, 0.55] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-[#4B5563] pointer-events-none"
            />
          )}

          {isOpen ? (
            <X className="w-5 h-5 text-white" />
          ) : (
            <>
              <span className="relative w-8 h-8 rounded-full bg-white text-[#4B5563] inline-flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                {isCallActive ? (
                  <Phone className="w-4 h-4" />
                ) : isAiSpeaking ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <MessageSquare className="w-4 h-4" />
                )}
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#4B5563] border-2 border-[#1D1D1F]"
                />
              </span>
              <span className="flex flex-col items-start text-left leading-none">
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-white">
                  Ask Sage
                </span>
                <span className="hidden sm:block text-[10px] tracking-[0.12em] uppercase text-white/70 mt-0.5">
                  {isCallActive ? 'On Call' : isAiSpeaking ? 'Speaking...' : 'Chat'}
                </span>
              </span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
