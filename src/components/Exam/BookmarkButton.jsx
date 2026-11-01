import {
    FaBookmark,
    FaRegBookmark,
} from "react-icons/fa";

export default function BookmarkButton({

    bookmarked,

    toggleBookmark,

}) {

    return (
        <div className="bookmark-btn-contaner">
        <button

            className="bookmark-btn"

            onClick={toggleBookmark}

            title="نشان گذاری سؤال"

        >

            {

                bookmarked

                    ?

                    <FaBookmark color="#ff9800" size={24} />

                    :

                    
<FaBookmark
  size={24}
  color="#d2d1d0"
  style={{
    stroke: "#fff",
    strokeWidth: 30,
    paintOrder: "stroke fill",
  }}
/>



            }

        </button>
        </div>

    );

}