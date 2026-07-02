import { server } from '@/constatnts/config';
import { userNotExist } from '@/redux/slices/authSlices';
import axios from 'axios';
import React from 'react';
import { MdLogout } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const user = useSelector((state) => state.auth.user);

  const handleLogout = async() => {
    try {
      await axios.get(`${server}/api/v1/user/log-out`, {withCredentials: true})
      dispatch(userNotExist());
      navigate("/")
    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <div className=" bg-blue-500 text-white rounded-lg p-2 hover:bg-red-600 transition cursor-pointer" onClick={handleLogout}>
  <MdLogout size={24} />
</div>
  )
}

export default Logout