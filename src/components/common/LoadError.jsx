// خطای دریافت اطلاعات (شبکه/سرور)؛ عمداً h1 و canonical ندارد
export default function LoadError() {
  return (
    <div className="container py-5 text-center">
      <p className="mb-3">دریافت اطلاعات انجام نشد. اتصال اینترنت را بررسی کنید.</p>

      <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
        تلاش دوباره
      </button>
    </div>
  );
}
