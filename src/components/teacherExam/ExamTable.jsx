export default function ExamTable({
  children,
  className = "",
}) {
  return (
    <div className="exam-table-wrapper">
      <table
        className={`exam-table ${className}`}
      >
        {children}
      </table>
    </div>
  );
}