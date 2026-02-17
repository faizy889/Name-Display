import React from 'react'
import {useSelector , useDispatch} from 'react-redux'
import {setName, 
  clearName, 
 selectuserName, 
selectisNameSaved,
 } from './nameSlice'
import App from './App'

const NameDisplay = () => {

const dispatch = useDispatch()



    return (
    <div>NameDisplay</div>
  )
}
export default NameDisplay