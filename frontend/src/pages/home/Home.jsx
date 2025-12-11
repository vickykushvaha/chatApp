
import React, { useEffect } from "react";
import styles from "./homePage.module.css";
import UserSideBar from "./UserSideBar";
import MessageContainer from "./MessageContainer";
import  {initializeSocket}  from '../../redux/socket/socket.action';
import { useDispatch, useSelector } from "react-redux";

function Home() {




// useEffect(() => {
//   const test = io("http://localhost:9091");

//   test.on("connect", () => console.log("CONNECTED:", test.id));
//   test.on("connect_error", (err) => console.log("ERROR:", err.message));
// }, []);

const {userProfile,isAuthenticate}=useSelector(state => state.userReducer)
const dispatch=useDispatch()

  const { isConnected, socketId } = useSelector((state) => state.socketReducer);


  useEffect(() => {
    if (!isAuthenticate || !userProfile?._id) return;

    dispatch(initializeSocket(userProfile._id));

  }, [isAuthenticate, userProfile?._id]);

  console.log("Socket Status:", isConnected, "ID:", socketId);





  return (
    <div className={styles.main_container}>
      <UserSideBar />
      <MessageContainer />
    </div>
  );
}

export default Home;

