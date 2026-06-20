import styles from "./MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500"


function MovieCard({ movie }) {
  const genres = movie?.genres || ["Adventure", "Action", "Thriller"];
  const imagePath = movie?.backdrop_path || movie?.poster_path;
  const posterUrl = imagePath?.startsWith?.("/")
    ? `${IMAGE_BASE}${imagePath}`
    : imagePath || "";

  return (
    <div className={styles.cardWrapper}>
      {/* poster image  */}
      <img className={styles.poster} src={posterUrl} alt="poster image" />

      {/* hover card  */}
      <div className={styles.hoverCard}>
        {/* img  */}
        <img className={styles.hoverImage} src={posterUrl} alt="hoover image" />
        {/* badge  */}
        <div className={styles.badge}>{movie?.badge || "Recently added"}</div>
        {/* button row */}
        <div className={styles.buttonsRow}>
          <FaCirclePlay className={styles.circleButton} color="white" size={40} />
          <BsPlusCircle className={styles.circleButton} color="white" size={40} />
          <GoCheckCircleFill className={styles.circleButton} color="white" size={40} />
          <IoIosArrowDropdownCircle  className={styles.circleButtonSmall} color="white" size={40} />
        </div>

        {/* meta data row */}
        <div className={styles.metaRow}>
          <span className={styles.tag}>{movie?.matureRating || "U/A 16+"}</span>
          <span className={styles.tag}>{movie?.category || "Movie"}</span>
          <span className={styles.tag}>{movie?.quality || "HD"}</span>
        </div>

        {/* genres  */}
        <div className={styles.genres}>
          {genres?.map((g, index) => {
            return (
              <span key={index}>
                {g}
                {index < genres.length - 1 && <span className={styles.dot}>⦁</span>}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
