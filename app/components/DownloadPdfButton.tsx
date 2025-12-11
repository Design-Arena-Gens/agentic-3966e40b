"use client";

import { useCallback, useState } from "react";
import jsPDF from "jspdf";
import { bookMeta, sections, dailyPractices, quotes } from "../content/summary";

function wrapText(doc: jsPDF, text: string, maxWidth: number) {
  const words = doc.splitTextToSize(text, maxWidth);
  return words as string[];
}

export function DownloadPdfButton() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = useCallback(async () => {
    if (isGenerating) return;
    setIsGenerating(true);

    try {
      const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "letter" });
      const marginX = 48;
      const marginY = 56;
      const lineHeight = 20;
      const maxWidth = 515;
      let cursorY = marginY;

      const addHeader = () => {
        doc.setFont("times", "bold");
        doc.setFontSize(28);
        doc.text(bookMeta.title, marginX, cursorY);
        cursorY += lineHeight + 6;

        doc.setFontSize(18);
        doc.setFont("times", "italic");
        doc.text(`लेखक: ${bookMeta.author}`, marginX, cursorY);
        cursorY += lineHeight;

        doc.setFont("times", "normal");
        doc.setFontSize(12);
        wrapText(doc, bookMeta.translatorNote, maxWidth).forEach((line) => {
          doc.text(line, marginX, cursorY);
          cursorY += lineHeight;
        });
        cursorY += 8;

        wrapText(doc, bookMeta.premise, maxWidth).forEach((line) => {
          doc.text(line, marginX, cursorY);
          cursorY += lineHeight;
        });
        cursorY += lineHeight;
      };

      const addFooter = (pageNumber: number) => {
        doc.setFontSize(10);
        doc.setFont("times", "italic");
        doc.text(`${bookMeta.title} · The Secret सारांश`, marginX, 760);
        doc.text(`${pageNumber}`, 550, 760, { align: "right" });
      };

      const ensureSpace = (required: number) => {
        if (cursorY + required > 720) {
          addFooter(doc.getNumberOfPages());
          doc.addPage();
          cursorY = marginY;
        }
      };

      addHeader();

      sections.forEach((section, index) => {
        ensureSpace(120);
        doc.setFontSize(18);
        doc.setFont("times", "bold");
        doc.text(`${index + 1}. ${section.title}`, marginX, cursorY);
        cursorY += lineHeight;

        doc.setFontSize(12);
        doc.setFont("times", "normal");
        wrapText(doc, section.excerpt, maxWidth).forEach((line) => {
          ensureSpace(lineHeight);
          doc.text(line, marginX, cursorY);
          cursorY += lineHeight;
        });

        cursorY += 4;
        doc.setFont("times", "bold");
        doc.text("मुख्य सूत्र:", marginX, cursorY);
        cursorY += lineHeight;

        doc.setFont("times", "normal");
        section.keyIdeas.forEach((idea) => {
          ensureSpace(lineHeight * 2);
          const bulletLines = wrapText(doc, idea, maxWidth - 24);
          doc.text("•", marginX, cursorY);
          const firstLine = bulletLines.shift();
          if (firstLine) {
            doc.text(firstLine, marginX + 16, cursorY);
          }
          cursorY += lineHeight;
          bulletLines.forEach((line) => {
            doc.text(line, marginX + 16, cursorY);
            cursorY += lineHeight;
          });
          cursorY += 4;
        });

        cursorY += 6;
      });

      ensureSpace(160);
      doc.setFont("times", "bold");
      doc.setFontSize(18);
      doc.text("दैनिक अभ्यास", marginX, cursorY);
      cursorY += lineHeight;

      doc.setFont("times", "normal");
      doc.setFontSize(12);
      dailyPractices.forEach((practice) => {
        ensureSpace(lineHeight * 4);
        doc.setFont("times", "bold");
        doc.text(`${practice.time} · ${practice.focus}`, marginX, cursorY);
        cursorY += lineHeight;
        doc.setFont("times", "normal");
        wrapText(doc, practice.details, maxWidth).forEach((line) => {
          doc.text(line, marginX + 16, cursorY);
          cursorY += lineHeight;
        });
        cursorY += 8;
      });

      ensureSpace(160);
      doc.setFont("times", "bold");
      doc.setFontSize(18);
      doc.text("प्रेरक उद्धरण", marginX, cursorY);
      cursorY += lineHeight;

      doc.setFontSize(12);
      quotes.forEach((quote) => {
        ensureSpace(lineHeight * 4);
        doc.setFont("times", "italic");
        wrapText(doc, `"${quote.text}"`, maxWidth).forEach((line) => {
          doc.text(line, marginX, cursorY);
          cursorY += lineHeight;
        });
        doc.setFont("times", "normal");
        doc.text(`— ${quote.source}`, marginX + 16, cursorY);
        cursorY += lineHeight + 8;
      });

      addFooter(doc.getNumberOfPages());
      doc.save("the-secret-summary-hindi.pdf");
    } finally {
      setIsGenerating(false);
    }
  }, [isGenerating]);

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isGenerating}
      className="group relative overflow-hidden rounded-full bg-gradient-to-r from-rust via-dusk to-rust px-6 py-3 text-sm font-medium uppercase tracking-[0.2em] text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-dusk/40 disabled:cursor-not-allowed disabled:opacity-75"
    >
      <span className="relative z-10 flex items-center gap-2">
        {isGenerating ? "PDF तैयार हो रहा है..." : "PDF डाउनलोड करें"}
      </span>
      <span className="absolute inset-0 translate-y-full bg-white/20 transition duration-500 group-hover:translate-y-0" />
    </button>
  );
}
