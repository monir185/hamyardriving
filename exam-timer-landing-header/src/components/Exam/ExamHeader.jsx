import './ExamHeader.scss';
import { useParams } from "react-router-dom";
import { POINTS_PER_QUESTION } from "../../config/exam";

export default function ExamHeader({
  type,
  examInfo,
  current,
  total,
  score,

  correctCount,
}) {
    const { examId } = useParams();
    const RealExamId =
  localStorage.getItem("RealExamId");
  return (
    <div className="exam-header">
      <div className="exam-header-top text-center">
        {type === 'learning' && (
          <>
            <span>فصل: </span>
            <span className='mx-1'>{examInfo.subject}</span>

            <span className="divider"> | </span>

            <span className='mx-1'>بخش: </span>
            <span>{examInfo.chapter}</span>
          </>
        )}

        {type === 'bookmark' && (
          <>
            <span className="exam-type">آزمون از سوالات نشان شده </span>
            <span className='mx-1'>فصل:</span>
            <span>{examInfo.subject}</span>

            <span className="divider">|</span>

            <span className='mx-1'>بخش:</span>
            <span>{examInfo.chapter}</span>
          </>
        )}

        {type === 'retry' && (
          <>
          
            <span>آزمون از سوالات پاسخ اشتباه  </span>
            <span className='mx-1'>فصل:</span>
            <span>{examInfo.subject}</span>

            <span className="divider">|</span>

            <span className='mx-1'>بخش:</span>
            <span>{examInfo.chapter}</span>
          </>
        )}
 {type === 'retry-live' && (
          <>
           <span>آزمون از سوالات پاسخ اشتباه  </span>
          {
            RealExamId  ?
             <strong className='mx-1'> آزمون شماره {RealExamId} </strong>

          
           :
           <>
            <span className='mx-1'>فصل:</span>
            <span>{examInfo.subject}</span>

            <span className="divider">|</span>

            <span className='mx-1'>بخش:</span>
            <span>{examInfo.chapter}</span>
            </>
          }
          </>
        )}
        {type === 'real' && (
          <>
            <strong> آزمون شماره {examId} </strong>
           
          </>
        )}

      </div>

      <div className="exam-progress">
        امتیاز: {'  '}
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${(correctCount / total) * 100}%`,
              display: 'inline',
            }}
          />
        </div>
        <span>
          {'  '}

          {score} از {total * POINTS_PER_QUESTION}
        </span>
      </div>
    </div>
  );
}
