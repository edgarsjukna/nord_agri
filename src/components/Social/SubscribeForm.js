// import { useEffect, useState } from "react";
// import cx from "classnames";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Message from "./Message";
import Loading from "../Loading";
import cx from "classnames";

export default function Subscribe() {
  const [responseMsg, setResponseMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      value: "",
    },
  });

  const [data, setData] = useState({
    subscribeEmail: "",
  });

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
        "https://api.nordagri.com/wp-json/contact-form-7/v1/contact-forms/1580/feedback",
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

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={"flex flex-col relative"}
    >
      {/* Message has been send */}
      <Message responseMsg={responseMsg} setResponseMsg={setResponseMsg} />
      {!responseMsg && (
        <div className="flex justify-center flex-col sm:flex-row">
          <input
            {...register("subscribeEmail", {
              required: "* Please enter your email",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "* Entered value does not match email format",
              },
            })}
            className="mb-5 sm:mb-0 rounded-sm sm:rounded-r-none sm:pl-4 text-na-gray-dark w-full sm:max-w-md h-12 text-center sm:text-left sm:h-auto"
            placeholder="Enter your email"
            onChange={(e) => {
              const value = { ...data, subscribeEmail: e.target.value };
              setData(value);
            }}
          />
          <button
            style={{ backgroundColor: "#1f381a" }}
            className="mx-auto sm:mx-0 rounded-full sm:rounded-l-none sm:rounded-r-sm text-white  text-sm font-semibold px-8 py-3 uppercase "
            type="submit"
          >
            {!loading ? (
              <Loading
                visible={true}
                showSpinner={false}
                message={"Subscribe!"}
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
      )}

      {
        <span
          className={cx(
            !errors.subscribeEmail?.message
              ? "opacity-0 max-h-0 p-0 mb-0"
              : "opacity-100 h-auto pt-5",
            "text-sm overflow-hidden transition-all"
          )}
        >
          {errors.subscribeEmail?.message}
        </span>
      }
    </form>
  );
}

//

// errors.subscribeEmail?.message ? "opacity-0 max-h-0 p-0 mb-0" : "opacity-100 h-auto p-5",
//         "font-semibold overflow-hidden transition-all text-white text-center rounded-md"
