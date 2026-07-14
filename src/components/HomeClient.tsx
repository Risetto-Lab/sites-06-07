"use client";

import { useCallback, useState } from "react";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import AboutTeaser from "@/components/AboutTeaser";
import EmailCaptureModal from "@/components/EmailCaptureModal";
import useIsMobile from "@/lib/useIsMobile";
import type { Character } from "@/lib/characters";

export default function HomeClient() {
  const isMobile = useIsMobile();
  const [modalState, setModalState] = useState<{ isOpen: boolean; selectedCard: Character | null }>({
    isOpen: false,
    selectedCard: null,
  });

  const openModal = useCallback(
    (character: Character | null = null) => setModalState({ isOpen: true, selectedCard: character }),
    []
  );
  const closeModal = useCallback(() => setModalState({ isOpen: false, selectedCard: null }), []);

  return (
    <>
      <Hero onOpenModal={openModal} isMobile={isMobile} />
      <HowItWorks />
      <AboutTeaser />
      <EmailCaptureModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        selectedCard={modalState.selectedCard}
      />
    </>
  );
}
