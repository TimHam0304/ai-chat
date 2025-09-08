import React from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css"; // `rehype-katex` does not import the CSS for you

/**
 * Component to render the messages send by the llm
 *
 * deepseek r1 uses a mix of markdown and latex syntax
 */
const MarkdownRenderer = ({ content }: { content: string }) => {
  // Use a regex to remove the <think> tags and their content
  const parts = content.split(/(<think>.*?<\/think>)/gs);

  return (
    <div className="flex-1">
      {parts.map((part, idx) => {
        if (part.startsWith("<think>") && part.endsWith("</think>")) {
          return (
            <div
              key={idx}
              className="text-muted-foreground italic mb-2 whitespace-pre-wrap break-words"
            >
              {part}
            </div>
          );
        }
        return (
          <ReactMarkdown
            remarkPlugins={[remarkMath]} // Plugin to parse LaTeX syntax
            rehypePlugins={[rehypeKatex]}
            className="whitespace-pre-wrap break-words [&>h1]:font-bold [&>h2]:font-bold [&>h3]:font-bold"
            key={idx}
          >
            {part}
          </ReactMarkdown>
        );
      })}
    </div>
  );
};

export default MarkdownRenderer;
