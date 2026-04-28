import { Divider } from "@mui/material";
import styles from "./styles.module.scss";
import Image from "next/image";
type portfolioData = any;
const WorkSession = ({ data }: portfolioData) => {
  return (
    <div className={styles.workSessionMain}>
      <div className={styles.workSession}>
        <div className={styles.contactHeading}>Work Experience</div>
        <Divider
          sx={{ height: "3px", backgroundColor: "#fff", width: "20%" }}
        />
        <div className={styles.workDetailSession}>
          <div className={styles.companydetails}>
            <a>
              <div className={styles.experienceDate}>2022-Present</div>
              <div className={styles.companyName}>Accacia.ai</div>
              <div className={styles.companyImage}>
                <Image
                  src="/images/self.jpeg"
                  alt="Githud"
                  width={300}
                  height={100}
                />
              </div>
              <div className={styles.technologies}>
                React.js, Bubble.io, TypeScript, Wordpress,
              </div>
            </a>
          </div>
          <div>TCS</div>
          <div>Cyber Infrastructure (P) Ltd</div>
        </div>
      </div>
    </div>
  );
};
export default WorkSession;
