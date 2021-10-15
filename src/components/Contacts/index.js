import { useEffect, useState } from "react";
import cx from "classnames";
import { useForm } from "react-hook-form";
import Message from "./message";
import Loading from "../Loading";
// import { mapValues } from "lodash";

export default function ContactForm({ styles }) {
  /**
   STYLES PROPS MUST RECAIVE OBJECT LIKE:

   const contactFormStyles = {
    allInputClasses: "rounded-md px-5 bg-white bg-opacity-5",
    lineTextInputClasses: "h-12",
    textInputClasses: "h-40 max-h-60 pt-4",
    labelClasses: "mb-4 font-bold",
    errorInputClasses: "border-red-600 focus:border-red-600",
    errorTextClasses: "my-2 text-red-600 text-xs",
  };
 */

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      value: "",
    },
  });

  const [data, setData] = useState({
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    contactMessage: "",
  });
  const [responseMsg, setResponseMsg] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset({ value: "" });
    }
  }, [responseMsg, reset]);

  const encodeFormData = (data) => {
    return Object.keys(data)
      .map(
        (key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key])
      )
      .join("&");
  };

  const onSubmit = () => {
    setLoading(true),
      fetch(
        "https://api.nordagri.com/wp-json/contact-form-7/v1/contact-forms/880/feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          },
          body: encodeFormData(data),
        }
      )
        .then(function (response) {
          if (!response.ok) {
            throw new Error(response.status);
          } else {
            return response.json();
          }
        })
        .then((data) => {
          setLoading(false), setResponseMsg(data?.message);
        })
        .catch((error) => {
          console.log("error: " + error);
        });
  };

  // const allInputClasses =
  //   "border border-gray-300 focus:border-gray-700 rounded-md px-5";
  // const lineTextInputClasses = "h-14";
  // const textInputClasses = "h-40 max-h-60 pt-4";
  // const labelClasses = "mb-4 font-bold";
  // const errorInputClasses = "border-red-600 focus:border-red-600";
  // const errorTextClasses = "my-2 text-red-600 text-xs";
  return (
    <div>
      {/* Notification */}
      <Message
        responseMsg={responseMsg}
        setResponseMsg={setResponseMsg}
        styles={styles.hasBeenSendMessage}
      />

      <form onSubmit={handleSubmit(onSubmit)} className={"flex flex-col"}>
        <div className="flex flex-wrap">
          {/* Field "Name" */}
          <div className="flex flex-col relative w-full md:w-4/12 md:pr-4 pb-6 md:pb-0">
            <label className={styles.labelClasses}>Name:</label>
            <input
              {...register("contactName", {
                required: "* This field is required",
              })}
              className={cx(
                styles.allInputClasses,
                styles.lineTextInputClasses,
                errors.contactName && styles.errorInputClasses
              )}
              id="contactName"
              type="text"
              placeholder="Enter your name"
              onChange={(e) => {
                const value = { ...data, contactName: e.target.value };
                setData(value);
              }}
            />
            {errors.contactName?.message && (
              <span className={styles.errorTextClasses}>
                {errors.contactName?.message}
              </span>
            )}
          </div>

          {/* Field "Email" */}
          <div className="flex flex-col relative w-full md:w-4/12 md:px-4 pb-6 md:pb-0">
            <label className={styles.labelClasses}>Email:</label>
            <input
              {...register("contactEmail", {
                required: "* This field is required",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Entered value does not match email format",
                },
              })}
              className={cx(
                styles.allInputClasses,
                styles.lineTextInputClasses,
                errors.contactEmail && styles.errorInputClasses
              )}
              placeholder="Enter your email"
              onChange={(e) => {
                const value = { ...data, contactEmail: e.target.value };
                setData(value);
              }}
            />
            {errors.contactEmail?.message && (
              <span className={styles.errorTextClasses}>
                {errors.contactEmail?.message}
              </span>
            )}
          </div>

          {/* Field "Phone" */}

          <div className="flex flex-col relative w-full md:w-4/12 md:pl-4 pb-6 md:pb-0">
            <label className={styles.labelClasses}>Phone:</label>
            <input
              {...register("contactPhone", {
                required: "* This field is required",
                pattern: {
                  value: /^(?=.*[0-9])[- +()0-9]+$/,
                  message: "Entered value does not match phone number format",
                },
              })}
              className={cx(
                styles.allInputClasses,
                styles.lineTextInputClasses,
                errors.contactPhone && styles.errorInputClasses
              )}
              placeholder="Enter your phone"
              onChange={(e) => {
                const value = { ...data, contactPhone: e.target.value };
                setData(value);
              }}
            />
            {errors.contactPhone?.message && (
              <span className={styles.errorTextClasses}>
                {errors.contactPhone?.message}
              </span>
            )}
          </div>
        </div>

        {/* Field "MESSAGE" */}

        <div className="flex flex-col relative w-full md:mt-6">
          <label className={styles.labelClasses}>Message:</label>
          <textarea
            {...register("contactMessage", {
              required: "* This field is required",
            })}
            className={cx(
              styles.allInputClasses,
              styles.textInputClasses,
              errors.contactMessage && styles.errorInputClasses
            )}
            rows="4"
            placeholder="Enter your text"
            onChange={(e) => {
              const value = { ...data, contactMessage: e.target.value };
              setData(value);
            }}
          />
          {errors.contactMessage?.message && (
            <span className={styles.errorTextClasses}>
              {errors.contactMessage?.message}
            </span>
          )}
        </div>
        <div className={styles.buttonWrapper}>
          <button className={styles.button} type="submit">
            {!loading ? (
              <Loading
                visible={true}
                showSpinner={false}
                message={"Send Message"}
                showMessage={true}
                contentColorClass={"text-white"}
              />
            ) : (
              <Loading
                visible={true}
                showSpinner={true}
                message={"Sending..."}
                showMessage={true}
                contentColorClass={"text-white"}
              />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
