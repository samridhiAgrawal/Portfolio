import Link from "next/link";
import styles from "./styles.module.scss";
const Header = () => {
  return (
    <>
      <div className={styles.navBarMain}>
        <div>
          <h2>SAMRIDHI</h2>
        </div>
        <div className={styles.menuBarMain}>
          <ul>
            <li>
              <Link href="">
                <p>About</p>
              </Link>
            </li>
            <li>
              <Link href="">
                <p>Skill</p>
              </Link>
            </li>
            <li>
              <Link href="">
                <p>Work</p>
              </Link>
            </li>
            <li>
              <Link href="">
                <p>Project</p>
              </Link>
            </li>
            <li>
              <Link href="">
                <p>Contact</p>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};
export default Header;
