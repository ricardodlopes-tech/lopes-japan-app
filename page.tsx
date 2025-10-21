'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MapPin, Clock, CheckCircle2, AlertCircle, UtensilsCrossed, FileText,
  Wallet2, MessageSquare, Plane, Calendar, ChevronRight, ArrowLeft,
  CloudRain, Sun, Train, Hotel, Map, Sparkles, Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const trips = [
  { id: 'japan-2026', flag: '🇯🇵', name: 'Japão 2026', period: '02–15 jan 2026', base: 'Tokyo • Osaka • Kyoto • Nara',
    next: { label: 'Trem Haruka → Kyoto', time: '13:20', icon: <Train className="w-4 h-4"/> },
    meal: { label: 'Kakinoha-zushi Honpo (Nara)', note: 'almoço único de Nara' },
    urgent: { label: 'Enviar malas via Takkyubin até 18h' },
    itinerary: [
      { time: '08:00', label: 'Check-out Osaka', icon: <Hotel className="w-4 h-4"/> },
      { time: '09:30', label: 'Parque de Nara 🦌', icon: <MapPin className="w-4 h-4"/> },
      { time: '12:00', label: 'Almoço: Kakinoha-zushi Honpo', icon: <UtensilsCrossed className="w-4 h-4"/> },
      { time: '14:30', label: 'Trem → Kyoto', icon: <Train className="w-4 h-4"/> },
      { time: '19:00', label: 'Jantar: Katsukura Kyoto Station', icon: <UtensilsCrossed className="w-4 h-4"/> },
    ],
    mapStops: ['Hotel Zentis Osaka','Nara Park','Kakinoha-zushi Honpo Nara','JR Kyoto Station','Katsukura Kyoto Station'],
    tasks: ['Enviar malas via Takkyubin', 'Confirmar reserva Sushi Tou', 'Carregar Suica/Pasmo'],
    reservations: [
      { type: 'Voo', title: 'KIX → HND', detail: 'ANA NH0123 • 10/01 10:40', icon: <Plane className="w-4 h-4"/> },
      { type: 'Hotel', title: 'Royal Park Hotel Iconic Shiodome', detail: '10–15/01 • Tokyo', icon: <Hotel className="w-4 h-4"/> },
      { type: 'Trem', title: 'Haruka Express', detail: '02/01 • 13:20', icon: <Train className="w-4 h-4"/> },
    ],
    food: [
      { name: 'Sushi Tou', note: 'Tabelog ~4.4 • experiência premium' },
      { name: 'Katsukura Kyoto Station', note: 'Tonkatsu clássico • vista noturna' },
    ],
    alerts: [
      { kind: 'clima', text: 'Chuva leve às 16:00 em Kyoto — considerar inverter com Nishiki Market (indoor).', icon: <CloudRain className="w-4 h-4"/> },
      { kind: 'tempo', text: 'Saia 10 min antes: fluxo maior no JR Kyoto Station.', icon: <Clock className="w-4 h-4"/> },
    ],
    expenses: [ { cat: 'Transporte', amount: 13800 }, { cat: 'Refeições', amount: 22600 }, { cat: 'Ingressos', amount: 5400 } ],
  },
  { id: 'dubai-2025', flag: '🇦🇪', name: 'Dubai 26–28 dez', period: '26–28 dez 2025', base: 'Al Barsha • Downtown',
    next: { label: 'Burj Lake — Fontes às 20:00', time: '19:30', icon: <MapPin className="w-4 h-4"/> },
    meal: { label: 'Asado (vista fontes)', note: 'reserva 19:45' },
    urgent: { label: 'Confirmar transfer p/ deserto' },
    itinerary: [
      { time: '22:00', label: 'Chegada DXB', icon: <Plane className="w-4 h-4"/> },
      { time: '23:30', label: 'Check-in Courtyard Marriott Al Barsha', icon: <Hotel className="w-4 h-4"/> },
      { time: '12:00', label: 'Downtown + Dubai Mall', icon: <MapPin className="w-4 h-4"/> },
      { time: '19:45', label: 'Jantar: Asado (Fontes)', icon: <UtensilsCrossed className="w-4 h-4"/> },
    ],
    mapStops: ['Courtyard by Marriott Al Barsha','Dubai Mall','Asado Restaurant Dubai','The Dubai Fountain'],
    tasks: ['Escolher mesa com vista fontes', 'Comparar Sonara vs Bab Al Shams', 'Separar AED 300 em cash'],
    reservations: [
      { type: 'Restaurante', title: 'Asado', detail: 'Mesa externa • 26/12 19:45', icon: <UtensilsCrossed className="w-4 h-4"/> },
      { type: 'Hotel', title: 'Courtyard Marriott Al Barsha', detail: '26–28/12', icon: <Hotel className="w-4 h-4"/> },
    ],
    food: [
      { name: 'Asado', note: 'Vista fontes • custo/benefício' },
      { name: 'Time Out Market Dubai', note: 'opções variadas e custo/benefício' },
    ],
    alerts: [ { kind: 'trânsito', text: 'Downtown com trânsito intenso 18–21h — sair 30 min antes.', icon: <AlertCircle className="w-4 h-4"/> } ],
    expenses: [ { cat: 'Transporte', amount: 180 }, { cat: 'Refeições', amount: 720 }, { cat: 'Passeios', amount: 980 } ],
  },
  { id: 'seoul-2025', flag: '🇰🇷', name: 'Seul 29/12–01/01', period: '29 dez 2025 – 1 jan 2026', base: 'Gangnam',
    next: { label: 'Check-out AC Marriott Gangnam', time: '11:00', icon: <Hotel className="w-4 h-4"/> },
    meal: { label: 'Samgeori Butchers (BBQ)', note: '5 min a pé' },
    urgent: { label: 'Emitir K-ETA / revisar bagagem de mão' },
    itinerary: [
      { time: '18:00', label: 'Chegada & Check-in — AC Marriott Gangnam', icon: <Hotel className="w-4 h-4"/> },
      { time: '20:00', label: 'Jantar leve no hotel', icon: <UtensilsCrossed className="w-4 h-4"/> },
      { time: '10:00', label: 'Gangnam • cafés • shopping', icon: <MapPin className="w-4 h-4"/> },
    ],
    mapStops: ['AC Hotel by Marriott Seoul Gangnam','Samgeori Butchers Gangnam'],
    tasks: ['Comparar voos GMP → KIX', 'Tempo até GMP ~35–50min de Gangnam', 'Reservar BBQ de despedida'],
    reservations: [ { type: 'Hotel', title: 'AC Marriott Gangnam', detail: '29/12–01/01', icon: <Hotel className="w-4 h-4"/> } ],
    food: [ { name: 'Samgeori Butchers', note: 'BBQ moderno • próximo ao hotel' } ],
    alerts: [ { kind: 'clima', text: 'Temperaturas próximas de 0–5°C à noite.', icon: <Sun className="w-4 h-4"/> } ],
    expenses: [ { cat: 'Transporte', amount: 240 }, { cat: 'Refeições', amount: 380 } ],
  },
];

const gmapsPlaceUrl = (name: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`;
const gmapsDirectionsUrl = (stops: string[]) => {
  if (!stops || stops.length < 2) return gmapsPlaceUrl(stops?.[0] || '');
  const origin = encodeURIComponent(stops[0]);
  const destination = encodeURIComponent(stops[stops.length - 1]);
  const waypoints = stops.slice(1, -1).map(encodeURIComponent).join('%7C');
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${waypoints ? `&waypoints=${waypoints}` : ''}`;
};

function Section({ title, children, right }: any) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        {right}
      </div>
      {children}
    </div>
  );
}

function CardRow({ items, withOpenInMaps }: any) {
  return (
    <div className="grid grid-cols-1 gap-3">
      {items.map((it: any, idx: number) => (
        <Card key={idx} className="backdrop-blur-sm border border-slate-200/60 shadow-sm">
          <CardContent className="p-4 flex items-start gap-3">
            <div className="mt-0.5">{it.icon}</div>
            <div className="flex-1">
              <p className="font-medium leading-tight">{it.title || it.name || it.label}</p>
              {it.detail && <p className="text-sm text-slate-600">{it.detail}</p>}
              {it.note && <p className="text-sm text-slate-600">{it.note}</p>}
            </div>
            {withOpenInMaps && (it.title || it.name) && (
              <Button size="sm" variant="secondary" onClick={() => window.open(gmapsPlaceUrl(it.title || it.name), '_blank')}>Abrir no Maps</Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function Page() {
  const [view, setView] = useState('home');
  const [activeTripId, setActiveTripId] = useState('japan-2026');
  const activeTrip = useMemo(() => trips.find(t => t.id === activeTripId)!, [activeTripId]);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiText, setAiText] = useState('Sugira um almoço com bom custo/benefício perto do próximo ponto.');

  const [reservationsByTrip, setReservationsByTrip] = useState(Object.fromEntries(trips.map(t => [t.id, (t as any).reservations])) as any);
  const [calendarSync, setCalendarSync] = useState(Object.fromEntries(trips.map(t => [t.id, false])) as any);
  const [pushEnabled, setPushEnabled] = useState(Object.fromEntries(trips.map(t => [t.id, false])) as any);

  const menu = [
    { id: 'home', label: 'Início', icon: <Clock className="w-5 h-5" /> },
    { id: 'itinerary', label: 'Roteiro', icon: <MapPin className="w-5 h-5" /> },
    { id: 'tasks', label: 'Pendências', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'reservations', label: 'Reservas', icon: <FileText className="w-5 h-5" /> },
    { id: 'food', label: 'Gastronomia', icon: <UtensilsCrossed className="w-5 h-5" /> },
    { id: 'alerts', label: 'Alertas', icon: <AlertCircle className="w-5 h-5" /> },
    { id: 'expenses', label: 'Gastos', icon: <Wallet2 className="w-5 h-5" /> },
    { id: 'notes', label: 'Notas', icon: <MessageSquare className="w-5 h-5" /> },
  ];

  const TripSwitcher = () => (
    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
      {trips.map(t => (
        <button
          key={t.id}
          onClick={() => setActiveTripId(t.id)}
          className={\`px-3 py-2 rounded-xl border text-sm flex items-center gap-2 transition \${activeTripId === t.id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}\`}
        >
          <span className="text-lg">{t.flag}</span>
          <span className="font-medium">{t.name}</span>
        </button>
      ))}
    </div>
  );

  const FuturistHeader = () => (
    <div className="relative">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900" />
      <div className="relative p-4 rounded-3xl border border-slate-200/60 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Japan Lopes</h2>
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
            <Calendar className="w-4 h-4" />{activeTrip.period}
          </div>
        </div>
        <p className="text-slate-600 dark:text-slate-300 mt-1">Base: {activeTrip.base}</p>
      </div>
    </div>
  );

  const HomeView = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <FuturistHeader />
      <TripSwitcher />

      <Section title="Próximos passos" right={<span className="text-xs text-slate-500 dark:text-slate-400">dinâmico • contexto</span>}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card className="bg-gradient-to-br from-slate-100 to-white dark:from-slate-800 dark:to-slate-900 border-slate-200/70 dark:border-slate-700">
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">Próximo compromisso</p>
              <div className="flex items-center gap-2 font-medium"><span>{activeTrip.next.icon}</span>{activeTrip.next.label} • {activeTrip.next.time}</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-100 to-white dark:from-slate-800 dark:to-slate-900 border-slate-200/70 dark:border-slate-700">
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">Próxima refeição</p>
              <div className="font-medium">{activeTrip.meal.label}</div>
              <p className="text-sm text-slate-600 dark:text-slate-300">{activeTrip.meal.note}</p>
              <div className="mt-2">
                <Button size="sm" variant="secondary" onClick={() => window.open(gmapsPlaceUrl(activeTrip.meal.label), '_blank')}>Abrir no Maps</Button>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-100 to-white dark:from-slate-800 dark:to-slate-900 border-slate-200/70 dark:border-slate-700">
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">Pendência urgente</p>
              <div className="font-medium">{activeTrip.urgent.label}</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section title="Resumo hoje" right={<Button size="sm" onClick={() => window.open(gmapsDirectionsUrl(activeTrip.mapStops), '_blank')}>Abrir rota do dia</Button>}>
        <Card>
          <CardContent className="p-4 space-y-2">
            {activeTrip.itinerary.map((it, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-14 text-sm text-slate-600 dark:text-slate-300">{it.time}</div>
                <div className="mt-0.5">{it.icon}</div>
                <div className="font-medium flex-1">{it.label}</div>
                {it.label.includes(':') && (
                  <Button size="sm" variant="secondary" onClick={() => {
                    const place = it.label.split(':')[1].trim();
                    window.open(gmapsPlaceUrl(place), '_blank');
                  }}>Mapa</Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Alertas inteligentes" right={<span className="text-xs text-slate-500 dark:text-slate-400">auto-ajustes</span>}>
        <CardRow items={activeTrip.alerts.map(a => ({ title: a.text, icon: a.icon }))} />
      </Section>

      <AIBar aiOpen={aiOpen} setAiOpen={setAiOpen} aiText={aiText} setAiText={setAiText} activeTrip={activeTrip} />
    </motion.div>
  );

  const ItineraryView = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"><ArrowLeft className="w-4 h-4"/>Voltar</button>
      <FuturistHeader />
      <Section title="Roteiro diário" right={<Button size="sm" onClick={() => window.open(gmapsDirectionsUrl(activeTrip.mapStops), '_blank')}>Abrir rota (Google Maps)</Button>}>
        <Card>
          <CardContent className="p-4 space-y-3">
            {activeTrip.itinerary.map((it, idx) => (
              <div key={idx} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-16 font-mono text-sm text-slate-700 dark:text-slate-300">{it.time}</div>
                  <div className="mt-0.5">{it.icon}</div>
                  <div className="font-medium truncate">{it.label}</div>
                </div>
                {it.label.includes(':') && (
                  <Button size="sm" variant="secondary" onClick={() => {
                    const place = it.label.split(':')[1].trim();
                    window.open(gmapsPlaceUrl(place), '_blank');
                  }}>Mapa</Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Mapa (simulado)">
        <Card>
          <CardContent className="p-4 flex items-center gap-3 text-slate-600 dark:text-slate-300">
            <Map className="w-4 h-4"/>
            Rotas do dia renderizadas aqui (Google/Apple Maps na versão com APIs).
          </CardContent>
        </Card>
      </Section>
    </motion.div>
  );

  const TasksView = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"><ArrowLeft className="w-4 h-4"/>Voltar</button>
      <FuturistHeader />
      <Section title="Pendências">
        <ul className="list-disc pl-6 space-y-1 text-slate-700 dark:text-slate-200">
          {activeTrip.tasks.map((t, i) => (<li key={i}>{t}</li>))}
        </ul>
      </Section>
    </motion.div>
  );

  const ReservationsView = () => {
    const list = reservationsByTrip[activeTripId] || [];

    const importarGmail = () => {
      const mocks = [
        { type: 'Voo', title: 'HND → LUX (conexão FRA)', detail: 'LH 715 • 15/01 12:05', icon: <Plane className="w-4 h-4"/> },
        { type: 'Restaurante', title: 'Sushi Tou', detail: '12/01 19:00 • 4 pax', icon: <UtensilsCrossed className="w-4 h-4"/> },
      ];
      setReservationsByTrip((prev: any) => ({ ...prev, [activeTripId]: [...list, ...mocks] }));
      alert('Reservas importadas do Gmail (simulado).');
    };

    const syncCalendar = () => {
      setCalendarSync((prev: any) => ({ ...prev, [activeTripId]: true }));
      alert('Eventos adicionados ao calendário (simulado).');
    };

    const enablePush = () => {
      setPushEnabled((prev: any) => ({ ...prev, [activeTripId]: true }));
      alert('Notificações push ativadas (simulado).');
    };

    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"><ArrowLeft className="w-4 h-4"/>Voltar</button>
        <FuturistHeader />
        <Section title="Reservas & documentos" right={
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={importarGmail}>Importar Gmail</Button>
            <Button size="sm" variant={calendarSync[activeTripId] ? 'secondary' : 'default'} onClick={syncCalendar}>
              <Calendar className="w-4 h-4 mr-1"/> {calendarSync[activeTripId] ? 'Calendário ok' : 'Sincronizar'}
            </Button>
            <Button size="sm" variant={pushEnabled[activeTripId] ? 'secondary' : 'default'} onClick={enablePush}>
              <Bell className="w-4 h-4 mr-1"/> {pushEnabled[activeTripId] ? 'Push ativo' : 'Ativar push'}
            </Button>
          </div>
        }>
          <CardRow items={list} withOpenInMaps />
        </Section>
      </motion.div>
    );
  };

  const FoodView = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"><ArrowLeft className="w-4 h-4"/>Voltar</button>
      <FuturistHeader />
      <Section title="Gastronomia sugerida">
        <div className="grid grid-cols-1 gap-3">
          {activeTrip.food.map((f: any, i: number) => (
            <Card key={i} className="border-slate-200/70 dark:border-slate-700">
              <CardContent className="p-4">
                <div className="font-medium">{f.name}</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">{f.note}</div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="secondary" onClick={() => window.open(gmapsPlaceUrl(f.name), '_blank')}>Abrir no Maps</Button>
                  <Button size="sm">Reservar</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </motion.div>
  );

  const AlertsView = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"><ArrowLeft className="w-4 h-4"/>Voltar</button>
      <FuturistHeader />
      <Section title="Alertas inteligentes">
        <CardRow items={activeTrip.alerts.map((a: any) => ({ title: a.text, icon: a.icon }))} />
      </Section>
    </motion.div>
  );

  const ExpensesView = () => {
    const total = activeTrip.expenses.reduce((s: number, e: any) => s + e.amount, 0);
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"><ArrowLeft className="w-4 h-4"/>Voltar</button>
        <FuturistHeader />
        <Section title="Gastos & câmbio" right={<span className="text-xs text-slate-500 dark:text-slate-400">total simulado</span>}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600 dark:text-slate-300">Total</div>
                <div className="font-semibold">¥ {total.toLocaleString('ja-JP')}</div>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2">
                {activeTrip.expenses.map((e: any, i: number) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-slate-700 dark:text-slate-200">{e.cat}</span>
                    <span className="font-medium">{e.amount.toLocaleString('ja-JP')}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Section>
      </motion.div>
    );
  };

  const NotesView = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"><ArrowLeft className="w-4 h-4"/>Voltar</button>
      <FuturistHeader />
      <Section title="Notas rápidas">
        <Card>
          <CardContent className="p-4 text-sm text-slate-700 dark:text-slate-200">
            Aqui você pode colar observações, links, números de reserva, etc.
          </CardContent>
        </Card>
      </Section>
    </motion.div>
  );

  function AIBar({ aiOpen, setAiOpen, aiText, setAiText, activeTrip }: any) {
    return (
      <div className="fixed bottom-16 left-0 right-0 px-4">
        <div className="max-w-md mx-auto">
          <AnimatePresence>
            {aiOpen && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
                <Card className="border-slate-200 dark:border-slate-700 shadow-lg">
                  <CardContent className="p-3">
                    <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">Assistente de viagem (IA)</div>
                    <div className="text-sm text-slate-700 dark:text-slate-200 mb-2">Contexto: {activeTrip.flag} {activeTrip.name}</div>
                    <div className="flex gap-2">
                      <input
                        value={aiText}
                        onChange={(e) => setAiText(e.target.value)}
                        className="flex-1 border rounded-lg px-3 py-2 text-sm dark:bg-slate-900 dark:border-slate-700"
                        placeholder="Pergunte: onde almoçar perto do próximo ponto?"
                      />
                      <Button onClick={() => alert('Resposta IA (simulada): Sugiro Katsukura às 19h, fila menor e custo/benefício ótimo.')}>
                        Perguntar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="flex justify-center mt-2">
            <Button variant={aiOpen ? 'secondary' : 'default'} onClick={() => setAiOpen(!aiOpen)} className="rounded-full">
              <Sparkles className="w-4 h-4 mr-2"/> {aiOpen ? 'Fechar IA' : 'Abrir IA'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const renderView = () => {
    switch (view) {
      case 'home': return <HomeView/>;
      case 'itinerary': return <ItineraryView/>;
      case 'tasks': return <TasksView/>;
      case 'reservations': return <ReservationsView/>;
      case 'food': return <FoodView/>;
      case 'alerts': return <AlertsView/>;
      case 'expenses': return <ExpensesView/>;
      case 'notes': return <NotesView/>;
      default: return <HomeView/>;
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto font-[system-ui]">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold tracking-tight">Japan Lopes</h1>
        <div className="text-xs text-slate-600 dark:text-slate-300">Futurista • IA • PWA</div>
      </header>

      {renderView()}

      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t dark:border-slate-700 flex justify-around p-2">
        {menu.map((item) => (
          <Button key={item.id} variant={view === item.id ? 'default' : 'ghost'} onClick={() => setView(item.id)} className="flex flex-col items-center gap-1 px-2">
            {item.icon}
            <span className="text-[11px]">{item.label}</span>
          </Button>
        ))}
      </nav>
    </div>
  );
}
