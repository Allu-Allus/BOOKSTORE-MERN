import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { MdOutlineModeEdit } from 'react-icons/md'
import { serverURL } from '../../service/serverURL'
import { editProfileAPI } from '../../service/allAPI'
import { toast } from 'react-toastify'
import { adminProfileUpdateContext } from '../../context/ContextShare'

function AdminSettings() {

  const [settingsDetails, setSettingsDetails] = useState({
    adminProfile: "",
    adminName: "",
    adminPassword: "",
    adminConfirmPassword: ""
  })
  console.log(settingsDetails);

  const [existingProfile, setExistingProfile] = useState("")
  const [token, setToken] = useState("")
  const [preview, setPreview] = useState("")
  const { setAdminProfileUpdateStatus } = useContext(adminProfileUpdateContext)
  const handleUpload = (e) => {
    setSettingsDetails({ ...settingsDetails, adminProfile: e.target.files[0] })
    if (e.target.files[0] != "") {
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url);

    }
  }
  console.log(preview);

  const handleReset = () => {
    let user = JSON.parse(sessionStorage.getItem("existingUser"))
    setSettingsDetails({ ...settingsDetails, adminName: user.username, adminPassword: user.password, adminConfirmPassword: user.password })
    setExistingProfile(user.profile
    )
    setPreview("")
  }

  const handleSubmit = async () => {
    const { adminName, adminPassword, adminConfirmPassword } = settingsDetails
    if (!adminName || !adminPassword || !adminConfirmPassword) {
      alert("Fill the form completely")

    } else {
      if (adminPassword != adminConfirmPassword) {
        alert("Password must match")
      } else {
        // create reqHeader
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }
        if (preview) {
          // formData
          const reqBody = new FormData()
          for (let key in settingsDetails) {
            if (key != "adminConfirmPassword") {
              reqBody.append(key, settingsDetails[key])
            }
          }
          const result = await editProfileAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("profile updated successfully")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)
          } else {
            toast.error("something went wrong")
          }

        } else {
          const result = await editProfileAPI({ username: adminName, password: adminPassword, profile: existingProfile }, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("profile updated successfully")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)

          } else {
            toast.error("something went wrong")
          }

        }
      }
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token")
      setToken(tok)
      let user = JSON.parse(sessionStorage.getItem("existingUser"))
      setSettingsDetails({ ...settingsDetails, adminName: user.username, adminPassword: user.password, adminConfirmPassword: user.password })
      setExistingProfile(user.profile
      )
    }
  }, [])
  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-[1fr_5fr] '>
        <div>
          <AdminSidebar />
        </div>
        <div className='p-5'>
          <h1 className='text-3xl font-semibold text-center'>Settings</h1>
          <div className='md:grid grid-cols-2 gap-10 px-10 mt-4 '>
            <div>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium porro dignissimos atque iure harum, est placeat cum cumque dicta nisi delectus, iusto hic culpa inventore. Temporibus suscipit saepe unde eligendi illo soluta cumque nostrum exercitationem cupiditate! Tenetur, unde deserunt rem error obcaecati, architecto asperiores quas in neque ut saepe sapiente possimus. Voluptatem dicta amet eum dolore nisi! Non nisi atque debitis veritatis error, asperiores itaque mollitia quaerat quis, nihil dolore maxime libero laudantium ratione recusandae dolores hic iste at suscipit. Accusantium sit voluptatibus animi necessitatibus amet perspiciatis dolore porro, consequatur non quis excepturi saepe velit cum, eligendi cumque recusandae explicabo.</p>
            </div>
            <div>
              <div className='bg-slate-500 rounded w-full min-h-fit py-15'>
                <div className='flex justify-center pb-10'>
                  <label htmlFor="upload">
                    <div className='relative'>
                      <input onChange={(e) => handleUpload(e)} className='hidden' type="file" name="avatar" id="upload"
                      />
                      {existingProfile == "" ?
                        <img
                          style={{ width: "150px", height: "150px", borderRadius: "50%" }}
                          src={preview ? preview : "https://cdn.pixabay.com/photo/2019/08/11/18/59/icon-4399701_1280.png"}
                          alt="Upload Avatar"
                        />
                        :

                        <img
                          style={{ width: "150px", height: "150px", borderRadius: "50%" }}
                          src={preview ? preview : `${serverURL}/upload/${existingProfile}`}
                          alt="Upload Profile"
                        />
                      }

                      <button type="button" className='px-2 py-2 bg-amber-300 text-white rounded absolute bottom-0 right-0' onClick={() => document.getElementById('upload').click()}><MdOutlineModeEdit /></button>
                    </div>
                  </label>
                </div>
                <div className='flex flex-col gap-2 justify-center px-10'>
                  <input value={settingsDetails?.adminName} onChange={(e) => setSettingsDetails({ ...settingsDetails, adminName: e.target.value })} placeholder='name' type="text" className='bg-white w-full py-1 outline-0 px-2 rounded' />
                  <input value={settingsDetails?.adminPassword} onChange={(e) => setSettingsDetails({ ...settingsDetails, adminPassword: e.target.value })} placeholder='password' type="text" className='bg-white w-full py-1 outline-0 px-2 rounded' />
                  <input value={settingsDetails?.adminConfirmPassword} onChange={(e) => setSettingsDetails({ ...settingsDetails, adminConfirmPassword: e.target.value })} placeholder='confirm password' type="text" className='bg-white w-full py-1 outline-0 px-2 rounded' />
                </div>
                <div className='flex justify-between px-10 gap-5 pt-10'>
                  <button onClick={handleReset} className='px-4 py-2 text-white bg-amber-600 rounded w-full cursor-pointer hover:bg-amber-500'>Reset</button>
                  <button onClick={handleSubmit} className='px-4 py-2 text-white bg-green-600 rounded w-full cursor-pointer hover:bg-green-500'>Submit</button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminSettings