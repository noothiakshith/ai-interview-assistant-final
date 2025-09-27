import React from 'react';
import jsPDF from 'jspdf';

const CandidateDetails = ({ candidate, onBack }) => {

  const generatePDF = () => {
    if (!candidate) {
      console.error("Attempted to generate PDF with no candidate data.");
      return;
    }

    const doc = new jsPDF();
    let yPos = 22; 

    const addText = (text, x, y, options = {}) => {
        const { size = 12, style = 'normal', maxWidth = 180 } = options;
        doc.setFontSize(size);
        doc.setFont(undefined, style);
        const lines = doc.splitTextToSize(text, maxWidth);
        doc.text(lines, x, y);
        return y + (lines.length * (size / 2.5));
    };

    yPos = addText(`${candidate.name}'s Interview Report`, 14, yPos, { size: 20, style: 'bold' });
    yPos += 10;

    yPos = addText(`Email: ${candidate.email || 'N/A'}`, 14, yPos);
    yPos = addText(`Phone: ${candidate.phone || 'N/A'}`, 14, yPos);
    yPos = addText(`Final Score: ${candidate.score} / 60`, 14, yPos, { size: 14, style: 'bold' });
    yPos += 10;

    if (candidate.summary) {
        yPos = addText('AI Summary', 14, yPos, { size: 16, style: 'bold' });
        yPos += 2;

        const summaryText = candidate.summary.summary || "No detailed summary provided.";
        yPos = addText(summaryText, 14, yPos);
        yPos += 5;

        const strengths = Array.isArray(candidate.summary.strengths) ? candidate.summary.strengths.join(', ') : (candidate.summary.strengths || "N/A");
        yPos = addText(`Strengths: ${strengths}`, 14, yPos);

        const improvements = Array.isArray(candidate.summary.areasForImprovement) ? candidate.summary.areasForImprovement.join(', ') : (candidate.summary.areasForImprovement || "N/A");
        yPos = addText(`Areas for Improvement: ${improvements}`, 14, yPos);
        yPos += 10;
    }

    yPos = addText('Full Transcript', 14, yPos, { size: 16, style: 'bold' });
    yPos += 2;

    if (candidate.answers && candidate.answers.length > 0) {
      candidate.answers.forEach((item, index) => {
        if (yPos > 260) {
          doc.addPage();
          yPos = 20;
        }

        yPos = addText(`Q${index + 1}: ${item.question}`, 14, yPos, { style: 'bold' });
        yPos = addText(`Answer: ${item.answer}`, 14, yPos);
        yPos = addText(`AI Score for this answer: ${item.score} / 10`, 14, yPos, { size: 10 });
        yPos += 8;
      });
    } else {
        addText("No answers were recorded.", 14, yPos);
    }

    doc.save(`${candidate.name.replace(/ /g, '_')}_report.pdf`);
  };

  return (
    <div className="candidate-details">
      <button onClick={onBack} className="back-button">
        &larr; Back to All Candidates
      </button>
      <button onClick={generatePDF} className="download-button">
        Download as PDF
      </button>
      
      <h2>{candidate.name}'s Interview Results</h2>
      
      <p><strong>Email:</strong> {candidate.email}</p>
      <p><strong>Phone:</strong> {candidate.phone}</p>
      <p><strong>Final Score:</strong> <strong style={{ fontSize: '1.5rem', color: '#4f46e5' }}>{candidate.score} / 60</strong></p>
      
      <h3>AI Summary</h3>
      {candidate.summary && (
        <div>
          <p>{candidate.summary.summary}</p>
          <p><strong>Strengths:</strong> {Array.isArray(candidate.summary.strengths) ? candidate.summary.strengths.join(', ') : candidate.summary.strengths}</p>
          <p><strong>Areas for Improvement:</strong> {Array.isArray(candidate.summary.areasForImprovement) ? candidate.summary.areasForImprovement.join(', ') : candidate.summary.areasForImprovement}</p>
        </div>
      )}
      
      <h3>Full Transcript</h3>
      <div>
        {candidate.answers.map((item, index) => (
          <div key={index} className="transcript-item">
            <h4>{`Q${index + 1}: ${item.question}`}</h4>
            <p><strong>Answer:</strong> {item.answer}</p>
            <p><small><strong>AI Score for this answer:</strong> {item.score} / 10</small></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CandidateDetails;
