"use client";
import dynamic from "next/dynamic";
import { Pagination } from "./Pagination";
import { useState } from "react";
import { PdfViewerMaxSimultaneousPages } from "@/constants/pdfConstants";

import type { PDFDocumentProxy } from "pdfjs-dist";

const PdfViewer = dynamic(
  () => import("./PdfView").then((mod) => mod.default),
  {
    ssr: false,
  }
);

export function PdfContainer() {
  const [numPages, setNumPages] = useState<number>();
  function onDocumentLoadSuccess({
    numPages: nextNumPages,
  }: PDFDocumentProxy): void {
    setNumPages(nextNumPages);
  }
  const pdfUrl = "/nachhaltigkeit.pdf";
  return (
    <div className="flex flex-1 pt-16">
      <div className="relative flex flex-col w-full h-full flex-flex-col items-center overflow-auto">
        <PdfViewer
          maxPages={numPages ? numPages : 1}
          onLoadSuccess={onDocumentLoadSuccess}
          pdffile={pdfUrl}
        />
        <div className="bg-card rounded-2xl fixed bottom-10 z-20">
          <Pagination
            jumpSize={PdfViewerMaxSimultaneousPages}
            maxPages={numPages ? numPages : 1}
          />
        </div>
      </div>
    </div>
  );
}
