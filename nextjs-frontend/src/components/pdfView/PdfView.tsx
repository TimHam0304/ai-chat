"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useId, useState } from "react";
import { useResizeObserver } from "@wojtekmaj/react-hooks";
import { pdfjs, Document, Page } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { OnDocumentLoadSuccess } from "react-pdf/dist/shared/types.js";
import { PdfViewerMaxSimultaneousPages } from "@/constants/pdfConstants";

import "./PdfView.css";

if (process.env.NODE_ENV !== "production") {
  const originalConsoleError = console.error;
  console.error = (...args) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("AbortException: TextLayer task cancelled")
    ) {
      return;
    }
    originalConsoleError(...args);
  };
}

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const options = {
  cMapUrl: "/cmaps/",
  standardFontDataUrl: "/standard_fonts/",
  wasmUrl: "/wasm/",
};

const resizeObserverOptions = {};

const maxWidth = 1000;
type PDFFile = string | File | null;

export default function Sample({
  pdffile,
  onLoadSuccess,
  maxPages,
}: {
  pdffile: string;
  onLoadSuccess: OnDocumentLoadSuccess;
  maxPages: number;
}) {
  const searchParams = useSearchParams();
  const pageParam = searchParams.get("page");
  const page =
    Number.isInteger(Number(pageParam)) && Number(pageParam) > 0
      ? Math.min(Number(pageParam), maxPages)
      : 1;
  const fileId = useId();
  const [file, setFile] = useState<PDFFile>(pdffile);

  const [containerRef, setContainerRef] = useState<HTMLElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>();

  const onResize = useCallback<ResizeObserverCallback>((entries) => {
    const [entry] = entries;

    if (entry) {
      setContainerWidth(entry.contentRect.width);
    }
  }, []);

  useResizeObserver(containerRef, resizeObserverOptions, onResize);

  return (
    <div className="Example w-full h-full">
      <div className="Example__container">
        <div className="Example__container__document" ref={setContainerRef}>
          <Document file={file} onLoadSuccess={onLoadSuccess} options={options}>
            {Array.from(
              new Array(PdfViewerMaxSimultaneousPages),
              (_el, index) => (
                <Page
                  key={`page_${index + page}`}
                  pageNumber={index + page}
                  width={
                    containerWidth
                      ? Math.min(containerWidth, maxWidth)
                      : maxWidth
                  }
                />
              )
            )}
          </Document>
        </div>
      </div>
    </div>
  );
}
