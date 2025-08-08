import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AI_PROMPT,
  SelectBudgetOptions,
  SelectTravelesList,
} from "@/constants";
import { chatSession } from "@/service/AIModal";
import React, { useEffect, useState } from "react";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { doc, setDoc } from "firebase/firestore";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { db } from "@/service/firebaseConfig";
import { useNavigate } from "react-router-dom";

function index() {
  const [place, setPlace] = React.useState();

  const [formData, setFormData] = React.useState([]);

  const [openDailog, setOpenDailog] = React.useState(false);

  const [loading, setLoading] = React.useState(false);


  
  const navigate=useNavigate();

  const handleInputCHange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  const login = useGoogleLogin({
    onSuccess: (codeResp) => GetUserProfile(codeResp),
    onError: (error) => console.log(error),
  });

  const onGenerateTrip = async () => {
    const user = localStorage.getItem("user");

    if (!user) {
      setOpenDailog(true);
      return;
    }

    if (
      (formData?.days > 5 && !formData?.location) ||
      !formData?.traveler ||
      !formData?.budget
    ) {
      toast("Please fill all the fields");
      return;
    }
    setLoading(true);
    const FINAL_PROMPT = AI_PROMPT
    .replace( "{location}",formData?.location?.label)
    .replace("{totalDays}", formData?.days)
    .replace("{traveler}", formData?.traveler)
    .replace("{budget}", formData?.budget);

    // console.log(FINAL_PROMPT);

    const result = await chatSession.sendMessage(FINAL_PROMPT);

    console.log("--", result?.response?.text());
    setLoading(false);
    SaveAiTrip(result?.response?.text());
  };
  const SaveAiTrip =async(TripData) => {
    setLoading(true);
    const user = JSON.parse(localStorage.getItem("user"));
    const docId = Date.now().toString();
    await setDoc(doc(db, "AITrips", docId), {
      userSelection: formData,
      tripData: JSON.parse(TripData),
      userEmail: user?.email,
      id: docId
    });
    setLoading(false);
    navigate('/view-trip/'+docId)
  }

  const GetUserProfile = (tokenInfo) => {
    axios
      .get(
        `https://www.googleapis.com/oauth2/v3/userinfo?access_token=${tokenInfo?.access_token}`,
        {
          headers: {
            Authorization: `Bearer ${tokenInfo?.access_token}`,
            Accept: "Application/json",
          },
        }
      )
      .then((resp) => {
        console.log(resp);
        localStorage.setItem("user", JSON.stringify(resp.data));
        setOpenDailog(false);
        onGenerateTrip();
      });
  };

  

  return (
    <div className="sm:px-10 md:px-32 lg:px-10 px-3 mt-10">
      <h2 className="font-bold text-3xl">
        Tell us your travel preferences🌴🫶🏕️
      </h2>
      <p className="mt-3 text-gray-500 text-xl">
        We will help you plan your trip
      </p>

      <div className="mt-20 flex flex-col gap-10">
        <div>
          <h2 className="text-xl my-3 font-medium">
            what is destination of your choice{" "}
          </h2>
          <GooglePlacesAutocomplete
            apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
            placeholder="Search Places ..."
            selectProps={{
              place,
              onChange: (v) => {
                setPlace(v);
                handleInputCHange("location", v);
              },
            }}
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl my-3 font-medium">
          how many days you want to travel
        </h2>
        <Input
          placeholder={"Ex-3"}
          type={"number"}
          onChange={(e) => handleInputCHange("days", e.target.value)}
        ></Input>
      </div>

      <div>
        <h2 className="text-xl my-3 font-medium">What is your budget ? </h2>
        <div className="grid grid-cols-3 gap-5 mt-5">
          {SelectBudgetOptions.map((item, index) => (
            <div
              key={index}
              onClick={() => handleInputCHange("budget", item.title)}
              className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg 
          ${
            formData?.budget == item.title
              ? " shadow-lg bg-blue-200 border-black text-white"
              : ""
          }>
          `}
            >
              <h2 className="text-4xl">{item.icon}</h2>
              <h2 className="font-bold text-lg">{item.title}</h2>
              <h2 className="text-sm text-gray-500">{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl my-3 font-medium">
          Who do you plan on travelling with on your next adventure ?
        </h2>
        <div className="grid grid-cols-3 gap-5 mt-5">
          {SelectTravelesList.map((item, index) => (
            <div
              key={index}
              onClick={() => handleInputCHange("traveler", item.people)}
              className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg
          ${
            formData?.traveler == item.people
              ? " shadow-lg bg-blue-200 border-black text-white"
              : ""
          }>
          `}
            >
              <h2 className="text-4xl">{item.icon}</h2>
              <h2 className="font-bold text-lg">{item.title}</h2>
              <h2 className="text-sm text-gray-500">{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>

      <div className="my-10 justify-end flex">
        <Button disabled={loading} onClick={onGenerateTrip}>
          {loading? 
            <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />: 'Generate Trip' }
        </Button>
      </div>

      <Dialog open={openDailog}>
        <DialogContent>
          <DialogHeader>
            <DialogDescription>
              <img src="/logo.svg" />
              <h2 className="font-bold text-lg mt-7">
                Sign In with Google to continue
              </h2>
              <p>Sign in to the app with Google authentication securely</p>
              <Button
                onClick={login}
                className="w-full mt-5 flex gap-4 items-center"
              >
                <FcGoogle className="h-7 w-7" />
                Sign In with Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default index;
