import { useLocation } from "react-router-dom";
import jsPDF from "jspdf";

function ResumeResult() {
  const { state } = useLocation();

  const resume = state;

  if (!resume) {
    return <h1>No Data Found</h1>;
  }

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text(`Score: ${resume.score}%`, 10, 10);

    doc.text("Feedback:", 10, 30);

    resume.feedback.forEach((item, index) => {
      doc.text(`${index + 1}. ${item}`, 10, 50 + index * 10);
    });

    doc.save("feedback.pdf");
  };

  return (
    <div className="container mx-auto mt-10">
      <h1 className="text-4xl mb-5">Resume Analysis</h1>

      <div className="bg-white shadow p-8 rounded">
        <h2 className="text-2xl">Resume Score</h2>

        <p className="text-6xl text-blue-600">{resume.score}%</p>

        <hr className="my-5" />

        <h2 className="text-2xl mb-3">Skills Found</h2>

        <div className="flex flex-wrap gap-3">
          {resume.skills.map((skill) => (
            <span key={skill} className="bg-blue-100 p-2 rounded">
              {skill}
            </span>
          ))}
        </div>

        <h2 className="text-2xl mt-8 mb-3">Suggestions</h2>

        <ul>
          {resume.feedback.map((item, index) => (
            <li key={index} className="mb-2">
              • {item}
            </li>
          ))}
        </ul>
      </div>
      <button
        onClick={downloadPDF}
        className="bg-green-600 text-white px-4 py-2 mt-5"
      >
        Download PDF
      </button>
    </div>
  );
}

export default ResumeResult;
