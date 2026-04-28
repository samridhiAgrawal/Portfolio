import Image from "next/image";
import styles from "./styles.module.scss";

type portfolioData = any;

const AboutSession = ({ data }: portfolioData) => {
  return (
    <div className={styles.aboutMainSession}>
      <div className={styles.url_and_Link}>
        <a>
          <Image
            src="/images/linkdin.png"
            alt="LinkedIn"
            width={30}
            height={30}
            priority
          />
        </a>
        <a>
          <Image
            src="/images/image.png"
            alt="Githud"
            width={30}
            height={30}
            priority
          />
        </a>
      </div>
      <div className={styles.homeSession}>
        <div>
          <Image
            src="/images/selfPhoto.jpeg"
            alt="Githud"
            width={400}
            height={400}
            priority
            style={{
              borderRadius: "100%",
              border: "1px solid #fff",
            }}
          />
        </div>

        <div className={styles.name_tittle}>
          <div className={styles.name_and_position}>
            <div className={styles.name}>{data?.name}</div>
            <div className={styles.tittle}>{data?.title}</div>
          </div>
          <div className={styles.downloadLink}>Download Resume</div>
        </div>
      </div>
    </div>
  );
};
export default AboutSession;
