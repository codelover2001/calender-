import React, { useState, useEffect, useMemo } from 'react';
import { Check, X, Flame, Target, Clock, TrendingUp, AlertCircle, BookOpen, Code2, Brain } from 'lucide-react';
import * as grindStorage from './grindStorage.js';

const PLAN_DATA = [
  { day: 1, date: '2026-06-03', dayName: 'WED', week: 1, hld: '30min OS revision + URL Shortener', lld: 'Parking Lot', dsa: 'Arrays/Hashmap — Two Sum, Buy/Sell Stock' },
  { day: 2, date: '2026-06-04', dayName: 'THU', week: 1, hld: '30min DBMS revision + Pastebin', lld: 'LRU Cache', dsa: 'Arrays — Product Except Self, Max Subarray, 3Sum' },
  { day: 3, date: '2026-06-05', dayName: 'FRI', week: 1, hld: '30min CN revision + Rate Limiter (all 5 algos)', lld: 'Bloom Filter', dsa: 'Sliding Window — Longest Substring, Min Window' },
  { day: 4, date: '2026-06-06', dayName: 'SAT', week: 1, hld: '30min SQL revision + WhatsApp Part 1', lld: 'Tic Tac Toe', dsa: 'Two Pointers — Container Water, Trapping Rain' },
  { day: 5, date: '2026-06-07', dayName: 'SUN', week: 1, isMock: true, mockNum: 1, hld: 'MOCK 1: URL Shortener (90min recorded)', lld: 'MOCK 1: Parking Lot (90min recorded)', dsa: 'Review recordings — 5 things missed' },
  { day: 6, date: '2026-06-08', dayName: 'MON', week: 1, hld: 'WhatsApp Part 2 + Slack', lld: 'Chat Application (Observer)', dsa: 'Stack — Valid Parens, Daily Temps, Min Stack' },
  { day: 7, date: '2026-06-09', dayName: 'TUE', week: 1, hld: 'Instagram full pipeline', lld: 'Pub Sub System', dsa: 'Binary Search — Rotated Array, Koko Bananas' },
  { day: 8, date: '2026-06-10', dayName: 'WED', week: 2, hld: 'Facebook News Feed (fan-out, celebrity)', lld: 'Vending Machine (State pattern)', dsa: 'Binary Search — Median 2 Sorted, Find Peak' },
  { day: 9, date: '2026-06-11', dayName: 'THU', week: 2, hld: 'Live Comments + Likes Counting', lld: 'ATM (State pattern)', dsa: 'Trees — Invert, Validate BST, LCA' },
  { day: 10, date: '2026-06-12', dayName: 'FRI', week: 2, hld: 'YouTube (upload → transcode → CDN)', lld: 'Elevator System', dsa: 'Trees BFS — Level Order, Right Side, Zigzag' },
  { day: 11, date: '2026-06-13', dayName: 'SAT', week: 2, hld: 'Netflix + Spotify', lld: 'Stack Overflow (full schema)', dsa: 'Trees DFS — Max Path Sum, Diameter' },
  { day: 12, date: '2026-06-14', dayName: 'SUN', week: 2, isMock: true, mockNum: 2, hld: 'MOCK 2: WhatsApp (90min recorded)', lld: 'MOCK 2: Chat App (90min recorded)', dsa: 'Review + Heap — Top K Frequent' },
  { day: 13, date: '2026-06-15', dayName: 'MON', week: 2, hld: 'Google Drive / Dropbox', lld: 'Library Management', dsa: 'Heap — Kth Largest, Merge K Lists, Median Stream' },
  { day: 14, date: '2026-06-16', dayName: 'TUE', week: 2, isHalfway: true, hld: 'Google Docs (CRDT/OT) + HALFWAY REFLECTION', lld: 'Notification System', dsa: 'Trie — Implement, Word Search II' },
  { day: 15, date: '2026-06-17', dayName: 'WED', week: 3, hld: 'Uber (geo-sharding, dispatch, ETA)', lld: 'Ride Hailing Service', dsa: 'Graph BFS — Islands, Rotting, Word Ladder' },
  { day: 16, date: '2026-06-18', dayName: 'THU', week: 3, hld: 'DoorDash/Swiggy (vs Uber)', lld: 'Online Food Delivery', dsa: 'Graph DFS — Clone, Course Sched, Pacific Atlantic' },
  { day: 17, date: '2026-06-19', dayName: 'FRI', week: 3, hld: 'Google Maps (graph, tiles)', lld: 'Splitwise (simplify debt)', dsa: 'Topological Sort — Course II, Alien Dict' },
  { day: 18, date: '2026-06-20', dayName: 'SAT', week: 3, hld: 'Airbnb (location+dates, no double-book)', lld: 'Meeting Scheduler', dsa: 'Union-Find + Dijkstra' },
  { day: 19, date: '2026-06-21', dayName: 'SUN', week: 3, isMock: true, mockNum: 3, hld: 'MOCK 3: Uber (90min recorded)', lld: 'MOCK 3: Splitwise (90min recorded)', dsa: 'Review — HLD speed improving?' },
  { day: 20, date: '2026-06-22', dayName: 'MON', week: 3, hld: 'Search Autocomplete + Web Crawler', lld: 'Movie Booking (seat concurrency)', dsa: 'DP 1D — House Robber, Climb Stairs, Word Break' },
  { day: 21, date: '2026-06-23', dayName: 'TUE', week: 3, hld: 'Amazon E-commerce + Flash Sale', lld: 'Shopping Cart + Inventory', dsa: 'DP 1D — LIS, Coin Change, Decode Ways' },
  { day: 22, date: '2026-06-24', dayName: 'WED', week: 4, hld: 'Payment System (idempotency, sagas)', lld: 'Payment Gateway', dsa: 'DP 2D — Unique Paths, Edit Distance, LCS' },
  { day: 23, date: '2026-06-25', dayName: 'THU', week: 4, hld: 'Load Balancer + API Gateway', lld: 'Logger (CoR) + Rate Limiter', dsa: 'Backtracking — Permutations, Subsets, Comb Sum' },
  { day: 24, date: '2026-06-26', dayName: 'FRI', week: 4, hld: 'Distributed Cache + CDN', lld: 'Version Control System', dsa: 'Backtracking — N-Queens, Word Search, Sudoku' },
  { day: 25, date: '2026-06-27', dayName: 'SAT', week: 4, hld: 'Message Queue + Object Storage S3', lld: 'URL Shortener LLD + In-Memory FS', dsa: 'Greedy — Jump II, Gas Station, Task Scheduler' },
  { day: 26, date: '2026-06-28', dayName: 'SUN', week: 4, isMock: true, mockNum: 4, hld: 'MOCK 4: Distributed Cache (90min)', lld: 'MOCK 4: Chess (90min)', dsa: 'Review + Bit Manip — Single Num, Counting Bits' },
  { day: 27, date: '2026-06-29', dayName: 'MON', week: 4, hld: 'Key-Value Store + Distributed Locking', lld: 'Chess Game (full code)', dsa: 'Mixed hard — weak patterns from Day 14' },
  { day: 28, date: '2026-06-30', dayName: 'TUE', week: 4, isFinal: true, hld: 'Top K + Leaderboard + 30-day reflection', lld: 'Stock Exchange OR redo weakest LLD', dsa: 'APPLY TO 5 JOBS TONIGHT' },
];

const TODAY = new Date().toISOString().split('T')[0];

const emptyLog = {
  status: 'not_started', // not_started | completed | failed
  blockA: 0,
  blockB: 0,
  blockC: 0,
  blockBSacred: null,
  badminton: null,
  sleepOnTime: null,
  hldLearned: '',
  hldConfused: '',
  lldPattern: '',
  lldImprove: '',
  dsaProblems: '',
  hardestMoment: '',
  mood: 5,
  tomorrowPriority: '',
};

function GrindTracker() {
  const [logs, setLogs] = useState({});
  const [selectedDay, setSelectedDay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editLog, setEditLog] = useState(null);
  const [saving, setSaving] = useState(false);

  // Load all logs
  useEffect(() => {
    async function loadLogs() {
      try {
        const result = await grindStorage.list('day:');
        const loadedLogs = {};
        const keys = result?.keys || [];
        for (const key of keys) {
          try {
            const r = await grindStorage.get(key);
            if (r) loadedLogs[key] = JSON.parse(r.value);
          } catch (e) {}
        }
        setLogs(loadedLogs);
      } catch (e) {
        console.error('Load failed', e);
      } finally {
        setLoading(false);
      }
    }
    loadLogs();
  }, []);

  const openDay = (day) => {
    const key = `day:${day.day}`;
    const existing = logs[key] || emptyLog;
    setSelectedDay(day);
    setEditLog({ ...emptyLog, ...existing });
  };

  const closeModal = () => {
    setSelectedDay(null);
    setEditLog(null);
  };

  const saveDay = async () => {
    if (!selectedDay || !editLog) return;
    setSaving(true);
    try {
      const totalHours = (parseFloat(editLog.blockA) || 0) + (parseFloat(editLog.blockB) || 0) + (parseFloat(editLog.blockC) || 0);
      const computedStatus = totalHours === 0 ? 'not_started' : totalHours >= 9 ? 'completed' : 'failed';
      const finalLog = { ...editLog, status: computedStatus, totalHours, savedAt: new Date().toISOString() };
      const key = `day:${selectedDay.day}`;
      await grindStorage.set(key, JSON.stringify(finalLog));
      setLogs(prev => ({ ...prev, [key]: finalLog }));
      closeModal();
    } catch (e) {
      console.error('Save failed', e);
      alert('Save failed. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const clearDay = async () => {
    if (!selectedDay) return;
    if (!confirm('Clear this day\'s log?')) return;
    setSaving(true);
    try {
      const key = `day:${selectedDay.day}`;
      await grindStorage.deleteKey(key);
      setLogs(prev => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      closeModal();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const stats = useMemo(() => {
    let completed = 0, failed = 0, totalHours = 0;
    let currentStreak = 0, longestStreak = 0, runningStreak = 0;
    PLAN_DATA.forEach(d => {
      const log = logs[`day:${d.day}`];
      if (!log || log.status === 'not_started') {
        runningStreak = 0;
        return;
      }
      totalHours += log.totalHours || 0;
      if (log.status === 'completed') {
        completed++;
        runningStreak++;
        longestStreak = Math.max(longestStreak, runningStreak);
        currentStreak = runningStreak;
      } else if (log.status === 'failed') {
        failed++;
        runningStreak = 0;
        currentStreak = 0;
      }
    });
    const logged = completed + failed;
    return { completed, failed, totalHours, longestStreak, currentStreak, logged };
  }, [logs]);

  const todaysPlan = useMemo(() => PLAN_DATA.find(d => d.date === TODAY), []);
  const completionPct = Math.round((stats.completed / 28) * 100);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace' }}>
        <div style={{ fontSize: '14px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#525252' }}>Loading logs...</div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      color: '#fafafa',
      fontFamily: 'JetBrains Mono, monospace',
      padding: '32px 24px 80px',
      backgroundImage: 'radial-gradient(circle at 15% 10%, rgba(255, 107, 53, 0.04) 0%, transparent 40%), radial-gradient(circle at 85% 90%, rgba(255, 107, 53, 0.03) 0%, transparent 40%)',
    }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::selection { background: #ff6b35; color: #0a0a0a; }
        input, textarea, button { font-family: inherit; }
        input:focus, textarea:focus { outline: none; }
        .grind-input { background: #0a0a0a; border: 1px solid #2a2a2a; color: #fafafa; padding: 10px 12px; font-size: 13px; width: 100%; transition: border-color 0.15s; font-family: 'JetBrains Mono', monospace; }
        .grind-input:focus { border-color: #ff6b35; }
        .grind-textarea { background: #0a0a0a; border: 1px solid #2a2a2a; color: #fafafa; padding: 10px 12px; font-size: 13px; width: 100%; resize: vertical; min-height: 60px; font-family: 'JetBrains Mono', monospace; line-height: 1.5; }
        .grind-textarea:focus { border-color: #ff6b35; outline: none; }
        .toggle-btn { padding: 8px 16px; background: transparent; border: 1px solid #2a2a2a; color: #737373; cursor: pointer; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; transition: all 0.15s; font-family: 'JetBrains Mono', monospace; }
        .toggle-btn:hover { border-color: #525252; color: #a3a3a3; }
        .toggle-btn.active-yes { background: #064e3b; border-color: #10b981; color: #6ee7b7; }
        .toggle-btn.active-no { background: #450a0a; border-color: #dc2626; color: #fca5a5; }
        .day-card { cursor: pointer; transition: all 0.2s; }
        .day-card:hover { transform: translateY(-2px); }
        @keyframes pulse-orange { 0%, 100% { box-shadow: 0 0 0 0 rgba(255, 107, 53, 0.4); } 50% { box-shadow: 0 0 0 8px rgba(255, 107, 53, 0); } }
        .today-pulse { animation: pulse-orange 2s infinite; }
        .scrollable::-webkit-scrollbar { width: 8px; }
        .scrollable::-webkit-scrollbar-track { background: #0a0a0a; }
        .scrollable::-webkit-scrollbar-thumb { background: #2a2a2a; }
        .scrollable::-webkit-scrollbar-thumb:hover { background: #ff6b35; }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* HEADER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '48px', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.3em', color: '#ff6b35', marginBottom: '8px', fontWeight: 700 }}>
              ▸ TRAINING LOG // SENIOR SDE PREP
            </div>
            <h1 style={{
              fontFamily: 'Instrument Serif, serif',
              fontSize: 'clamp(48px, 7vw, 84px)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 0.9,
              margin: 0,
              fontStyle: 'italic',
            }}>
              28 days.<br />
              <span style={{ color: '#ff6b35' }}>no excuses.</span>
            </h1>
          </div>
          <div style={{ textAlign: 'right', minWidth: '200px' }}>
            <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#525252', textTransform: 'uppercase' }}>Window</div>
            <div style={{ fontSize: '14px', color: '#a3a3a3', marginTop: '4px' }}>JUN 03 → JUN 30 · 2026</div>
            <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#525252', textTransform: 'uppercase', marginTop: '16px' }}>Daily Hours</div>
            <div style={{ fontSize: '14px', color: '#a3a3a3', marginTop: '4px' }}>11.5h target · 9h floor</div>
          </div>
        </div>

        {/* STATS GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1px', background: '#2a2a2a', border: '1px solid #2a2a2a', marginBottom: '48px' }}>
          <StatBox icon={<Target size={14} />} label="DAYS COMPLETE" value={`${stats.completed}/28`} accent="#fafafa" sub={`${completionPct}% of plan`} />
          <StatBox icon={<Clock size={14} />} label="TOTAL HOURS" value={stats.totalHours.toFixed(1)} accent="#ff6b35" sub={`of ~322h target`} />
          <StatBox icon={<Flame size={14} />} label="CURRENT STREAK" value={stats.currentStreak} accent="#fbbf24" sub={`longest: ${stats.longestStreak}`} />
          <StatBox icon={<AlertCircle size={14} />} label="FAILED DAYS" value={stats.failed} accent={stats.failed > 0 ? '#dc2626' : '#525252'} sub="below 9h floor" />
          <StatBox icon={<TrendingUp size={14} />} label="LOGGED" value={stats.logged} accent="#a3a3a3" sub={`${28 - stats.logged} pending`} />
        </div>

        {/* PROGRESS BAR */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '11px', letterSpacing: '0.2em', color: '#525252' }}>
            <span>PROGRESS</span>
            <span>{completionPct}%</span>
          </div>
          <div style={{ height: '4px', background: '#1a1a1a', position: 'relative' }}>
            <div style={{ height: '100%', width: `${completionPct}%`, background: 'linear-gradient(90deg, #ff6b35 0%, #fbbf24 100%)', transition: 'width 0.4s' }} />
          </div>
        </div>

        {/* TODAY'S FOCUS (if applicable) */}
        {todaysPlan && (
          <div style={{ border: '1px solid #ff6b35', padding: '24px', marginBottom: '48px', background: 'rgba(255, 107, 53, 0.03)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-1px', left: '24px', background: '#0a0a0a', padding: '0 12px', color: '#ff6b35', fontSize: '10px', letterSpacing: '0.3em', fontWeight: 700, transform: 'translateY(-50%)' }}>
              ▸ TODAY · {todaysPlan.dayName} {new Date(todaysPlan.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }).toUpperCase()}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: '96px', fontStyle: 'italic', lineHeight: 1, color: '#ff6b35' }}>
                {String(todaysPlan.day).padStart(2, '0')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: 0 }}>
                <FocusRow icon={<BookOpen size={13} />} label="HLD · 9:30 → 1:30" value={todaysPlan.hld} />
                <FocusRow icon={<Code2 size={13} />} label="LLD · 2:00 → 6:30 🔒" value={todaysPlan.lld} sacred />
                <FocusRow icon={<Brain size={13} />} label="DSA · 9:00 → 12:00" value={todaysPlan.dsa} />
              </div>
              <button onClick={() => openDay(todaysPlan)} style={{ padding: '14px 24px', background: '#ff6b35', border: 'none', color: '#0a0a0a', cursor: 'pointer', fontSize: '12px', letterSpacing: '0.2em', fontWeight: 700, textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
                LOG TODAY →
              </button>
            </div>
          </div>
        )}

        {/* CALENDAR GRID */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.3em', color: '#525252', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span>▸ THE GRID</span>
            <div style={{ flex: 1, height: '1px', background: '#1a1a1a' }} />
            <span style={{ color: '#737373' }}>CLICK ANY DAY TO LOG</span>
          </div>
        </div>

        {[1, 2, 3, 4].map(week => (
          <div key={week} style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: '#525252', marginBottom: '12px' }}>
              WEEK 0{week}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
              {PLAN_DATA.filter(d => d.week === week).map(day => {
                const log = logs[`day:${day.day}`];
                const isToday = day.date === TODAY;
                return <DayCard key={day.day} day={day} log={log} isToday={isToday} onClick={() => openDay(day)} />;
              })}
            </div>
          </div>
        ))}

        {/* FOOTER */}
        <div style={{ marginTop: '64px', padding: '32px', border: '1px solid #1a1a1a', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: '24px', color: '#a3a3a3', marginBottom: '8px' }}>
            "JEE-you wasn't motivated every day.<br />
            <span style={{ color: '#ff6b35' }}>JEE-you just showed up.</span>"
          </div>
          <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: '#525252', marginTop: '16px' }}>
            BLOCK B (2:00 — 6:30 PM) IS SACRED. NEVER SKIP.
          </div>
        </div>
      </div>

      {/* MODAL */}
      {selectedDay && editLog && (
        <div onClick={closeModal} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 100, padding: '24px', overflowY: 'auto', backdropFilter: 'blur(8px)' }}>
          <div onClick={e => e.stopPropagation()} className="scrollable" style={{ background: '#0a0a0a', border: '1px solid #ff6b35', maxWidth: '720px', width: '100%', padding: '32px', maxHeight: '90vh', overflowY: 'auto' }}>

            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', borderBottom: '1px solid #1a1a1a', paddingBottom: '20px' }}>
              <div>
                <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: '#ff6b35', marginBottom: '4px' }}>
                  DAY {String(selectedDay.day).padStart(2, '0')} OF 28 · {selectedDay.dayName} {new Date(selectedDay.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }).toUpperCase()}
                  {selectedDay.isMock && ' · MOCK TEST'}
                  {selectedDay.isHalfway && ' · HALFWAY'}
                  {selectedDay.isFinal && ' · FINAL DAY'}
                </div>
                <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: '32px', fontStyle: 'italic' }}>
                  daily log.
                </div>
              </div>
              <button onClick={closeModal} style={{ background: 'transparent', border: '1px solid #2a2a2a', color: '#a3a3a3', cursor: 'pointer', padding: '8px', display: 'flex' }}>
                <X size={16} />
              </button>
            </div>

            {/* Plan Reminder */}
            <div style={{ background: '#141414', padding: '16px', marginBottom: '24px', border: '1px solid #1a1a1a' }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#525252', marginBottom: '10px' }}>TODAY'S PLAN</div>
              <PlanLine label="HLD" value={selectedDay.hld} />
              <PlanLine label="LLD" value={selectedDay.lld} sacred />
              <PlanLine label="DSA" value={selectedDay.dsa} />
            </div>

            {/* Hours */}
            <Section label="HOURS STUDIED">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <HourInput label="Block A · 9:30-1:30" max={4} value={editLog.blockA} onChange={v => setEditLog({...editLog, blockA: v})} />
                <HourInput label="Block B · 2-6:30 🔒" max={4.5} value={editLog.blockB} onChange={v => setEditLog({...editLog, blockB: v})} sacred />
                <HourInput label="Block C · 9-12" max={3} value={editLog.blockC} onChange={v => setEditLog({...editLog, blockC: v})} />
              </div>
              <div style={{ marginTop: '8px', fontSize: '11px', color: '#525252' }}>
                Total: {((parseFloat(editLog.blockA) || 0) + (parseFloat(editLog.blockB) || 0) + (parseFloat(editLog.blockC) || 0)).toFixed(1)}h · Floor: 9h · Target: 11.5h
              </div>
            </Section>

            {/* Discipline checks */}
            <Section label="DISCIPLINE">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <YesNoRow label="Block B (2-6:30) kept sacred — phone away?" value={editLog.blockBSacred} onChange={v => setEditLog({...editLog, blockBSacred: v})} />
                <YesNoRow label="Badminton 7-8 PM played?" value={editLog.badminton} onChange={v => setEditLog({...editLog, badminton: v})} />
                <YesNoRow label="Sleep before 12:30 AM?" value={editLog.sleepOnTime} onChange={v => setEditLog({...editLog, sleepOnTime: v})} />
              </div>
            </Section>

            {/* HLD reflection */}
            <Section label="HLD REFLECTION">
              <TextField label="1 thing I learned today" value={editLog.hldLearned} onChange={v => setEditLog({...editLog, hldLearned: v})} />
              <TextField label="1 thing I still don't get" value={editLog.hldConfused} onChange={v => setEditLog({...editLog, hldConfused: v})} />
            </Section>

            {/* LLD reflection */}
            <Section label="LLD REFLECTION">
              <TextField label="Design pattern(s) used" value={editLog.lldPattern} onChange={v => setEditLog({...editLog, lldPattern: v})} />
              <TextField label="1 thing I'd code better next time" value={editLog.lldImprove} onChange={v => setEditLog({...editLog, lldImprove: v})} />
            </Section>

            {/* DSA */}
            <Section label="DSA PROBLEMS SOLVED">
              <TextField label="Problems & quick notes" value={editLog.dsaProblems} onChange={v => setEditLog({...editLog, dsaProblems: v})} multiline />
            </Section>

            {/* Reflection */}
            <Section label="REFLECTION">
              <TextField label="Hardest moment today" value={editLog.hardestMoment} onChange={v => setEditLog({...editLog, hardestMoment: v})} multiline />
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '10px', letterSpacing: '0.2em', color: '#737373', marginBottom: '6px' }}>MOOD / ENERGY · {editLog.mood}/10</label>
                <input type="range" min="0" max="10" value={editLog.mood} onChange={e => setEditLog({...editLog, mood: parseInt(e.target.value)})} style={{ width: '100%', accentColor: '#ff6b35' }} />
              </div>
              <TextField label="Tomorrow's #1 priority (one sentence)" value={editLog.tomorrowPriority} onChange={v => setEditLog({...editLog, tomorrowPriority: v})} />
            </Section>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #1a1a1a' }}>
              <button onClick={saveDay} disabled={saving} style={{ flex: 1, padding: '14px', background: '#ff6b35', border: 'none', color: '#0a0a0a', cursor: saving ? 'wait' : 'pointer', fontSize: '12px', letterSpacing: '0.2em', fontWeight: 700, textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
                {saving ? 'SAVING...' : 'SAVE LOG'}
              </button>
              <button onClick={clearDay} disabled={saving} style={{ padding: '14px 20px', background: 'transparent', border: '1px solid #2a2a2a', color: '#737373', cursor: 'pointer', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────

function StatBox({ icon, label, value, accent, sub }) {
  return (
    <div style={{ background: '#0a0a0a', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '120px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#525252' }}>
        {icon}
        <span style={{ fontSize: '9px', letterSpacing: '0.2em', fontWeight: 600 }}>{label}</span>
      </div>
      <div>
        <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: '48px', fontStyle: 'italic', color: accent, lineHeight: 1, marginTop: '12px' }}>
          {value}
        </div>
        <div style={{ fontSize: '10px', color: '#525252', marginTop: '4px', letterSpacing: '0.05em' }}>{sub}</div>
      </div>
    </div>
  );
}

function FocusRow({ icon, label, value, sacred }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', color: sacred ? '#fbbf24' : '#737373' }}>
        {icon}
        <span style={{ fontSize: '10px', letterSpacing: '0.2em', fontWeight: 600 }}>{label}</span>
      </div>
      <div style={{ fontSize: '14px', color: '#fafafa', paddingLeft: '21px' }}>{value}</div>
    </div>
  );
}

function DayCard({ day, log, isToday, onClick }) {
  const status = log?.status || 'not_started';
  const hours = log?.totalHours || 0;

  let borderColor = '#1a1a1a';
  let bg = '#0f0f0f';
  let accentText = '#525252';
  let statusIcon = null;
  let statusLabel = '—';

  if (status === 'completed') {
    borderColor = '#10b981';
    bg = 'rgba(16, 185, 129, 0.04)';
    accentText = '#10b981';
    statusIcon = <Check size={12} />;
    statusLabel = 'DONE';
  } else if (status === 'failed') {
    borderColor = '#dc2626';
    bg = 'rgba(220, 38, 38, 0.04)';
    accentText = '#dc2626';
    statusIcon = <X size={12} />;
    statusLabel = 'FAILED';
  }

  if (isToday) {
    borderColor = '#ff6b35';
  }

  const specialLabel = day.isMock ? `MOCK ${day.mockNum}` : day.isHalfway ? 'HALFWAY' : day.isFinal ? 'APPLY' : null;

  return (
    <div onClick={onClick} className={`day-card ${isToday ? 'today-pulse' : ''}`} style={{
      background: bg,
      border: `1px solid ${borderColor}`,
      padding: '14px',
      minHeight: '140px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
    }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
          <div style={{ fontSize: '9px', letterSpacing: '0.2em', color: '#737373', fontWeight: 600 }}>{day.dayName} · {new Date(day.date).getDate()}</div>
          {statusIcon && <div style={{ color: accentText }}>{statusIcon}</div>}
        </div>
        <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: '40px', fontStyle: 'italic', lineHeight: 1, color: isToday ? '#ff6b35' : '#fafafa' }}>
          {String(day.day).padStart(2, '0')}
        </div>
        {specialLabel && (
          <div style={{ marginTop: '4px', fontSize: '8px', letterSpacing: '0.2em', color: '#fbbf24', fontWeight: 700 }}>
            ▸ {specialLabel}
          </div>
        )}
      </div>
      <div>
        <div style={{ height: '1px', background: '#1a1a1a', margin: '8px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#525252' }}>
          <span>{hours > 0 ? `${hours.toFixed(1)}h` : '—'}</span>
          <span style={{ color: accentText, fontWeight: 600 }}>{statusLabel}</span>
        </div>
      </div>
    </div>
  );
}

function PlanLine({ label, value, sacred }) {
  return (
    <div style={{ display: 'flex', gap: '12px', marginBottom: '6px', fontSize: '12px' }}>
      <div style={{ width: '36px', color: sacred ? '#fbbf24' : '#737373', fontWeight: 600, letterSpacing: '0.1em', flexShrink: 0 }}>{label}</div>
      <div style={{ color: '#fafafa', lineHeight: 1.5 }}>{value}</div>
    </div>
  );
}

function Section({ label, children }) {
  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: '#ff6b35', marginBottom: '12px', fontWeight: 600 }}>
        ▸ {label}
      </div>
      {children}
    </div>
  );
}

function HourInput({ label, max, value, onChange, sacred }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '9px', letterSpacing: '0.15em', color: sacred ? '#fbbf24' : '#737373', marginBottom: '6px', fontWeight: 600 }}>{label}</label>
      <input type="number" step="0.5" min="0" max={max} value={value} onChange={e => onChange(parseFloat(e.target.value) || 0)} className="grind-input" placeholder="0" />
    </div>
  );
}

function YesNoRow({ label, value, onChange }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #141414' }}>
      <span style={{ fontSize: '12px', color: '#a3a3a3' }}>{label}</span>
      <div style={{ display: 'flex', gap: '4px' }}>
        <button onClick={() => onChange(true)} className={`toggle-btn ${value === true ? 'active-yes' : ''}`}>YES</button>
        <button onClick={() => onChange(false)} className={`toggle-btn ${value === false ? 'active-no' : ''}`}>NO</button>
      </div>
    </div>
  );
}

function TextField({ label, value, onChange, multiline }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <label style={{ display: 'block', fontSize: '10px', letterSpacing: '0.2em', color: '#737373', marginBottom: '6px' }}>{label}</label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} className="grind-textarea" />
        : <input type="text" value={value} onChange={e => onChange(e.target.value)} className="grind-input" />
      }
    </div>
  );
}

export default GrindTracker;
