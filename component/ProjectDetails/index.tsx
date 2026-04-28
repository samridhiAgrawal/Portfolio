import { Divider } from "@mui/material";
import styles from "./styles.module.scss";
import Image from "next/image";
import { Launch } from "@mui/icons-material";
type portfolioData = any;
const ProjectSession = ({ data }: portfolioData) => {
  const projectDetails = data?.projects;
  console.log("samrihdis", projectDetails);
  return (
    <div className={styles.workSessionMain}>
      <div className={styles.workSession}>
        <div className={styles.contactHeading}>Project</div>
        <Divider
          sx={{ height: "3px", backgroundColor: "#fff", width: "10%" }}
        />
        <div className={styles.workDetailSession}>
          {projectDetails?.map(
            (
              item: {
                name: string;
                imageUrl: string;
                technologies: string[];
                description: string;
                url: string;
              },
              index: number
            ) => (
              <div key={index} className={styles.companydetails}>
                <div className={styles.companyImage}>
                  <Image
                    crossOrigin="anonymous"
                    src={item?.imageUrl}
                    alt={item?.name}
                    objectFit="cover"
                    // width={500}
                    // height={200}
                    layout="fill"
                    style={{ borderRadius: "10px 10px 0px 0px" }}
                  />
                </div>
                <div className={styles.description_and_tech}>
                  <div className={styles.companyName}>{item?.name}</div>
                  <div className={styles.description}>{item?.description}</div>
                  <div className={styles.technologies}>
                    {item?.technologies}
                  </div>
                  <div className={styles.liveStatus}>
                    <a href={item?.url}>
                      <div className={styles.liveHead}>Live</div>
                      <Launch style={{ width: "20px", height: "20px" }} />
                    </a>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
export default ProjectSession;
