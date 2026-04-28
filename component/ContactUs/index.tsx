"use client";
import {
  LocationOnOutlined,
  MailOutline,
  PhoneOutlined,
} from "@mui/icons-material";
import { Box, Divider, TextField } from "@mui/material";
import styles from "./styles.module.scss";
import { useForm, FormProvider } from "react-hook-form";
type portfolioData = any;
const ContactUsSession = ({ data }: portfolioData) => {
  const methods = useForm();
  return (
    <div className={styles.contactUsMain}>
      <div className={styles.contactSession}>
        <div className={styles.contactHeading}>Contact With Me</div>
        <Divider
          sx={{ height: "3px", backgroundColor: "#fff", width: "50%" }}
        />
        <div className={styles.contactdetailSession}>
          <div className={styles.innerDetails}>
            <MailOutline />
            <span>{data?.contact?.email}</span>
          </div>
          <div className={styles.innerDetails}>
            <PhoneOutlined />
            <span>{data?.contact?.phone}</span>
          </div>
          <div className={styles.innerDetails}>
            <LocationOnOutlined />
            <span>{data?.contact?.location}</span>
          </div>
        </div>
      </div>
      <FormProvider {...methods}>
        <form
          className={styles.formDiV}
          onSubmit={methods.handleSubmit((data) => console.log(data))}
        >
          <div>
            <div className={styles.formMainDiv}>
              <div className={styles.formInnerSession}>
                <TextField
                  error
                  required
                  id="outlined-required"
                  label="Name"
                  defaultValue=""
                  size="small"
                  value={""}
                  sx={{
                    mb: 2,
                    "& .MuiAutocomplete-inputRoot": {
                      // height: '45px',
                      padding: "5px 5px",
                    },
                    "& .MuiInputBase-root-MuiOutlinedInput-root": {
                      borderColor: "#fff",
                    },
                    "& .MuiFormControl-root-MuiTextField-root": {
                      marginBottom: "0px",
                    },
                  }}
                />
              </div>
              <div className={styles.formInnerSession}>
                <TextField
                  error
                  required
                  id="outlined-required"
                  label="Email"
                  defaultValue=""
                  size="small"
                  value={""}
                />
              </div>
              <div className={styles.formInnerSession}>
                <TextField
                  error
                  required
                  id="outlined-required"
                  label="Message"
                  defaultValue=""
                  multiline
                  rows={5}
                />
              </div>
              <button type="submit">Submit</button>
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};
export default ContactUsSession;
