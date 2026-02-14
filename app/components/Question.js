// 'use client';
// import React, { useEffect, useState } from 'react';

// const Question = ({ problemId, darkTheme }) => {  
//   const [pdfText, setPdfText] = useState('Loading...');

//   const formatPdfText = (text) => {
//     text = text.replace(/Problem Code:\s*\w*/gi, '');
//       const titleMatch = text.match(/Title:\s*(.*?)\s*Problem Statement:/i);
//     const problemTitle = titleMatch ? titleMatch[1].trim() : '';
  
//     // 3️⃣ Extract Plem Statement
//     const problemStatementMatch = text.match(/Problem Statement:\s*(.*?)(?=(Input\s*Format|Output\s*Format|Constraints|Example|Note|Input\s*:|$))/is);
//     const problemStatement = problemStatementMatch ? problemStatementMatch[1].trim() : '';
  
//     text = text.replace(/\bProblem Statement\b\s*/gi, '');
//     text = text.replace(/\s+/g, ' ').trim();
  
//     text = text.replace(/\bInput\s*Format\b:?/gi, '\n<strong>Input Format:</strong>\n');
//     text = text.replace(/\bOutput\s*Format\b:?/gi, '\n<strong>Output Format:</strong>\n');
  
//     // 6️⃣ Convert Input/Output to table
//     text = text.replace(
//       /Input\s*:\s*(.*?)\s*Output\s*:\s*(.*?)(?=(<strong>|Constraints|Note|Example|Input\s*:|$))/gis,
//       (_, inputContent, outputContent) => {
//         const inputLines = inputContent.trim().split(/\s+/);
//         const outputLines = outputContent.trim().split(/\s+/);
//         const maxLength = Math.max(inputLines.length, outputLines.length);
  
//         const rows = [];
//         for (let i = 0; i < maxLength; i++) {
//           rows.push(
//             `<tr><td><pre>${inputLines[i] || ''}</pre></td><td><pre>${outputLines[i] || ''}</pre></td></tr>`
//           );
//         }
  
//         return `
//         <table class="io-table">
//           <tr>
//             <th>Input</th>
//             <th>Output</th>
//           </tr>
//           ${rows.join('\n')}
//         </table>
//         `;
//       }
//     );
  
//     // 7️⃣ Format Example, Constraints, Note
//     text = text.replace(/\b(Example|Constraints|Note)\b:/gi, '\n<strong>$1:</strong>\n');
//     text = text.replace(/(<strong>Example:<\/strong>)(.*?)(?=<strong>|$)/gis, (_, heading, content) => {
//       return `${heading}\n<pre>${content.trim()}</pre>`;
//     });
  
//     // 8️⃣ Extract matches for reordering
//     const inputFormatMatch = text.match(/<strong>Input Format:<\/strong>.*?(?=<strong>|$)/is);
//     const outputFormatMatch = text.match(/<strong>Output Format:<\/strong>.*?(?=<strong>|$)/is);
//     const constraintsMatch = text.match(/<strong>Constraints:<\/strong>.*?(?=<strong>|$)/is);
//     const tableMatch = text.match(/<table class="io-table">.*?<\/table>/is);
  
//     let reordered = '';
//     if (problemTitle) reordered += `<h2>${problemTitle}</h2>\n\n`;
//     if (problemStatement) reordered += `<strong>Problem Statement:</strong>\n${problemStatement}\n\n`;
//     if (inputFormatMatch) reordered += inputFormatMatch[0] + '\n\n';
//     if (outputFormatMatch) reordered += outputFormatMatch[0] + '\n\n';
//     if (constraintsMatch) reordered += constraintsMatch[0] + '\n\n';
//     if (tableMatch) reordered += tableMatch[0] + '\n\n';
  
//     return reordered.trim();
//   };
  
  

//   useEffect(() => {
//     const loadPdf = async () => {
//       try {
//         const pdfjsLib = await import('pdfjs-dist/build/pdf');
//         await import('pdfjs-dist/build/pdf.worker.entry');

//         pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

//         const response = await fetch(`https://judge.csbasics.in/api/v4/contests/1/problems/${problemId}/statement?strict=false`);

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }

//         const blob = await response.blob();
//         const reader = new FileReader();

//         reader.onload = async () => {
//           const typedArray = new Uint8Array(reader.result);
//           const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;

//           let text = '';
//           for (let i = 1; i <= pdf.numPages; i++) {
//             const page = await pdf.getPage(i);
//             const content = await page.getTextContent();
//             const pageText = content.items.map(item => item.str).join(' ');
//             text += `${pageText}\n\n`;
//           }

//           setPdfText(formatPdfText(text));
//         };

//         reader.readAsArrayBuffer(blob);
//       } catch (err) {
//         setPdfText('Failed to load PDF.');
//         console.error(err);
//       }
//     };

//     if (problemId) {
//       loadPdf();
//     }
//   }, [problemId]);

//   return (
//     <div className={`quest-text ${darkTheme ? 'dark' : ''}`}> 
//       <pre style={{ whiteSpace: 'pre-wrap' }} dangerouslySetInnerHTML={{ __html: pdfText }}></pre>
//     </div>
//   );
// };

// export default Question;




'use client';
import React, { useEffect, useState } from 'react';
import { useFullScreen } from './Fullscreen';

const Question = ({ problemId, darkTheme }) => {  
  const [pdfText, setPdfText] = useState('Loading...');
  const { targetRef, toggleFullScreen } = useFullScreen();

  const formatPdfText = (text) => {
    text = text.replace(/Problem Code:\s*\w*/gi, '');
    const titleMatch = text.match(/Title:\s*(.*?)\s*Problem Statement:/i);
    const problemTitle = titleMatch ? titleMatch[1].trim() : '';

    const problemStatementMatch = text.match(/Problem Statement:\s*(.*?)(?=(Input\s*Format|Output\s*Format|Constraints|Example|Note|Input\s*:|$))/is);
    const problemStatement = problemStatementMatch ? problemStatementMatch[1].trim() : '';

    text = text.replace(/\bProblem Statement\b\s*/gi, '');
    text = text.replace(/\s+/g, ' ').trim();

    text = text.replace(/\bInput\s*Format\b:?/gi, '\n<strong>Input Format:</strong>\n');
    text = text.replace(/\bOutput\s*Format\b:?/gi, '\n<strong>Output Format:</strong>\n');

    text = text.replace(
      /Input\s*:\s*(.*?)\s*Output\s*:\s*(.*?)(?=(<strong>|Constraints|Note|Example|Input\s*:|$))/gis,
      (_, inputContent, outputContent) => {
        const inputLines = inputContent.trim().split(/\s+/);
        const outputLines = outputContent.trim().split(/\s+/);
        const maxLength = Math.max(inputLines.length, outputLines.length);

        const rows = [];
        for (let i = 0; i < maxLength; i++) {
          rows.push(
            `<tr><td><pre>${inputLines[i] || ''}</pre></td><td><pre>${outputLines[i] || ''}</pre></td></tr>`
          );
        }

        return `
        <table class="io-table">
          <tr>
            <th>Input</th>
            <th>Output</th>
          </tr>
          ${rows.join('\n')}
        </table>
        `;
      }
    );

    text = text.replace(/\b(Example|Constraints|Note)\b:/gi, '\n<strong>$1:</strong>\n');
    text = text.replace(/(<strong>Example:<\/strong>)(.*?)(?=<strong>|$)/gis, (_, heading, content) => {
      return `${heading}\n<pre>${content.trim()}</pre>`;
    });

    const inputFormatMatch = text.match(/<strong>Input Format:<\/strong>.*?(?=<strong>|$)/is);
    const outputFormatMatch = text.match(/<strong>Output Format:<\/strong>.*?(?=<strong>|$)/is);
    const constraintsMatch = text.match(/<strong>Constraints:<\/strong>.*?(?=<strong>|$)/is);
    const tableMatch = text.match(/<table class="io-table">.*?<\/table>/is);

    let reordered = '';
    if (problemTitle) reordered += `<h2>${problemTitle}</h2>\n\n`;
    if (problemStatement) reordered += `<strong>Problem Statement:</strong>\n${problemStatement}\n\n`;
    if (inputFormatMatch) reordered += inputFormatMatch[0] + '\n\n';
    if (outputFormatMatch) reordered += outputFormatMatch[0] + '\n\n';
    if (constraintsMatch) reordered += constraintsMatch[0] + '\n\n';
    if (tableMatch) reordered += tableMatch[0] + '\n\n';

    return reordered.trim();
  };

  useEffect(() => {
    const loadPdf = async () => {
      try {
        const pdfjsLib = await import('pdfjs-dist/build/pdf');
        await import('pdfjs-dist/build/pdf.worker.entry');

        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

        const response = await fetch(`https://judge.csbasics.in/api/v4/contests/1/problems/${problemId}/statement?strict=false`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const blob = await response.blob();
        const reader = new FileReader();

        reader.onload = async () => {
          const typedArray = new Uint8Array(reader.result);
          const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;

          let text = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const pageText = content.items.map(item => item.str).join(' ');
            text += `${pageText}\n\n`;
          }

          setPdfText(formatPdfText(text));
        };

        reader.readAsArrayBuffer(blob);
      } catch (err) {
        setPdfText('Failed to load PDF.');
        console.error(err);
      }
    };

    if (problemId) {
      loadPdf();
    }
  }, [problemId]);

  return (
    <div ref={targetRef} className={`quest-text ${darkTheme ? 'dark' : ''}`}>
      <div
        className="FullScreen"
        onClick={toggleFullScreen}
        title="Toggle Full Screen"
      >
        ⤢
      </div>
      <pre style={{ whiteSpace: 'pre-wrap' }} dangerouslySetInnerHTML={{ __html: pdfText }}></pre>
    </div>
  );
};

export default Question;
