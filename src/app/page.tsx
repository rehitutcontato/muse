import { WorldCanvas } from '@/components/world/WorldCanvas';
import { TopNav } from '@/components/ui/TopNav';
import { Passport } from '@/components/ui/Passport';
import { PassoModals } from '@/components/ui/PassoModals';
import { DebugHud } from '@/components/ui/DebugHud';
import { Station01Hero } from '@/components/stations/Station01Hero';
import { Station02Life } from '@/components/stations/Station02Life';
import { Station03Vm } from '@/components/stations/Station03Vm';
import { Station04Comm } from '@/components/stations/Station04Comm';
import { Station05Control } from '@/components/stations/Station05Control';
import {
  FooterGround,
  Station06Trust,
  Station07Proactive,
  Station08Workshop,
  Station09More,
  Station10Arrival,
} from '@/components/stations/Stations06To10';

export default function HomePage() {
  return (
    <>
      {/* Camada L0: Mundo 3D fixo com fallback SSR instantâneo */}
      <WorldCanvas />

      {/* Camada L2: Navegação, Passaporte persistente, Modais nativos <dialog> e Debug HUD */}
      <TopNav />
      <Passport />
      <PassoModals />
      <DebugHud />

      {/* Camada L1: Conteúdo semântico das 10 estações com scroll diagonal nativo */}
      <main className="passo-main">
        <Station01Hero />
        <Station02Life />
        <Station03Vm />
        <Station04Comm />
        <Station05Control />
        <Station06Trust />
        <Station07Proactive />
        <Station08Workshop />
        <Station09More />
        <Station10Arrival />
      </main>

      <FooterGround />
    </>
  );
}
