export default function RandomExamForm({
  chapters,
  startChapter,
  setStartChapter,
  endChapter,
  setEndChapter,
  count,
  setCount,
  createRandomExamHandler,
}) {
  return (
    <div className="random-box">

      <label>
        از فصل:

        <select
          value={startChapter}
          onChange={(e) =>
            setStartChapter(e.target.value)
          }
        >
          <option value="">
            انتخاب فصل
          </option>

          {chapters.map((ch) => (
            <option
              key={ch.id}
              value={ch.id}
            >
              {ch.title}
            </option>
          ))}
        </select>
      </label>

      <br />

      <label>
        تا فصل:

        <select
          value={endChapter}
          onChange={(e) =>
            setEndChapter(e.target.value)
          }
        >
          <option value="">
            انتخاب فصل
          </option>

          {chapters.map((ch) => (
            <option
              key={ch.id}
              value={ch.id}
            >
              {ch.title}
            </option>
          ))}
        </select>
      </label>

      <br />

      <label>
        تعداد سوالات:

        <input
          type="number"
          value={count}
          onChange={(e) =>
            setCount(e.target.value)
          }
        />
      </label>

      <div className="button-container">
        <button
          className="primary-btn"
          onClick={createRandomExamHandler}
        >
          🎲 ساخت آزمون تصادفی
        </button>
      </div>
    </div>
  );
}