import cover from "../assets/cover.jpg";
import profile from "../assets/profile.jpg";
const Card = () => {
  return (
    <div className="bg-white flex flex-col items-center justify-between h-100 w-80 mx-w-96 rounded-4xl  py-2 border-2 shadow-2xl shadow-neutral-500">
      <div className="profile-wrapper relative  w-[95%] h-[40%] rounded-4xl">
        <div className="cover h-full w-full">
          <img
            src={cover}
            alt="Cover Image"
            className="h-full w-full rounded-4xl"
          />
        </div>
        <div className="profile absolute left-1/2 top-1/2 -translate-x-1/2 border-pink-200 bg-white w-25 h-25 rounded-full border-2 p-1">
          <img
            src={profile}
            alt="profile-picture"
            className="h-full w-full rounded-full object-cover object-center"
          />
        </div>
      </div>
      <div className="bio-wrapper flex flex-col items-center justify-around border-2  h-[50%] w-[95%]">
        <div className="bio-info flex flex-col gap-2 items-center justify-center w-full h-auto  text-neutral-600">
          <h3 className="font-bold text-2xl text-pink-900">Noah Thompson</h3>
          <h6 className="text-center text-sm w-[70%]">
            Product Designer who focuses on simplicity & usability.
          </h6>
        </div>
        <div className="likes-count mt-3 h-auto w-full rounded-2xl bg-neutral-100 shadow-xl shadow-neutral-500 flex flex-row items-center justify-evenly py-2 px-2">
          <div className="flex flex-col items-center justify-between px-1 py-1  ">
            <h5 className="text-black font-semibold text-xl">72.9K</h5>
            <h6 className="text-neutral-500">Likes</h6>
          </div>
          <div className="flex flex-col items-center justify-between px-1 py-1  ">
            <h5 className="text-black font-semibold text-xl">828</h5>
            <h6 className="text-neutral-500">Posts</h6>
          </div>
          <div className="flex flex-col items-center justify-between px-1 py-1  ">
            <h5 className="text-black font-semibold text-xl">329.9K</h5>
            <h6 className="text-neutral-500">Views</h6>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
