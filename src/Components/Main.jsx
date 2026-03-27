import React from 'react'
import { useRef, useEffect, useState } from 'react'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Main = () => {
    const ref = useRef();
    const siteRef = useRef()
    const userRef = useRef()
    const passRef = useRef()
    const [allPassword, setAllPassword] = useState([])
    const [editIndex, setEditIndex] = useState(null);


    //    Show Passwords Logic
    const showPassword = () => {
        if (ref.current.src.includes("icons/eye.svg")) {
            ref.current.src = "icons/eyecross.svg"
            passRef.current.type = "password"
        }
        else {
            ref.current.src = "icons/eye.svg"
            passRef.current.type = "text"
        }
    }


    // -------------------------Save Passwords dynamically in mongodb --------------------------
    const saveData = async () => {
        const site = siteRef.current.value.trim()
        const username = userRef.current.value.trim()
        const password = passRef.current.value.trim()

        if (site.length > 5 && username.length > 5 && password.length > 5) {
            const data = { site, username, password };

            // agar tum eidt kar rhe ho toh ye chalega /
            if (editIndex !== null) {
                const id = editIndex;

                await fetch(`http://localhost:5001/api/passwords/${editIndex}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });

                // Replace only that entry in state
                const updatedList = allPassword.map((item, i) =>
                    item._id === editIndex ? { ...item, ...data } : item
                );
                setAllPassword(updatedList)

                toast("✏️ Updated successfully");
                setEditIndex(null); // reset edit mode
            }

            // Agar tum edit ni kar rhe ho toh ye normal wala chalega 
            else {

                const res = await fetch("http://localhost:5001/api/passwords", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });

                const result = await res.json();
                setAllPassword([...allPassword, { ...data, _id: result.insertedId }]);
                toast("✅ Data saved successfully");
            }

            // Clear input fields
            siteRef.current.value = "";
            userRef.current.value = "";
            passRef.current.value = "";
        } else {
            toast("⚠️ Please enter minimum 5 characters!");
        }
    };


    //-----------------------load data from Mongo  -----------------------D
    useEffect(() => {
        fetch("http://localhost:5001/api/passwords")
            .then(res => res.json())
            .then(data => setAllPassword(data))
            .catch(err => console.error(err))
    }, [])


    //------------------------------------- delete data from Mongo DB ------------------
    const handleDelete = async (id) => {
        let c = confirm("You really want to delete ?")
        if (c) {
            await fetch(`http://localhost:5001/api/passwords/${id}`, {
                method: "DELETE"
            })
            setAllPassword(allPassword.filter(item => item._id !== id))

            toast('User data deleted', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",

            });
        }
    }

    //--------------------------- handle the edit process --------------------
    const handleEdit = (item) => {
        siteRef.current.value = item.site;
        userRef.current.value = item.username;
        passRef.current.value = item.password;
        setEditIndex(item._id); // ab is row ki ID store ho gayi
    };



    return (
        <>
            {/* // Toast notifications */}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />


            <div className=" h-[85vh] md:min-h-[85vh] ">
                <div className="    md:w-[60vw] py-5 mx-auto my-8 flex flex-col items-center  rounded-xl">
                    <div className="logo font-bold text-xl">
                        <span className='text-green-600'> &lt; </span>
                        Pass
                        <span className='text-green-500'>OP</span>
                        <span className='text-green-600'> /&gt;</span>
                    </div>
                    <div className="p"><p>
                        Your own Password manager...</p></div>
                    <div className="inputsbox  md:flex md:flex-col md:w-xl my-4 md:my-8 gap-5 ">
                        <input ref={siteRef} type="text" placeholder='Enter site url or name' className=' border border-green-800 py-2 px-2 rounded-xl' />
                    </div>
                    <div className="flex  flex-col gap-4  md:flex-row md:gap-10 ">
                        <input ref={userRef} type="text" placeholder='Enter username' className='  py-2 px-2 rounded-xl border border-green-800' />
                        <input ref={passRef} type="password" placeholder='Enter Password' className='  py-2 px-2 rounded-xl border border-green-800' />
                        <span className=' absolute  top-76 right-32 md:relative md:right-18 cursor-pointer md:top-2' >
                            <img className='h-6' ref={ref} onClick={showPassword} src="icons/eyecross.svg" alt="p" />
                        </span>
                    </div>


                    <button onClick={saveData} className=' w-fit  px-2 py-1 my-4 flex justify-center items-center gap-2 font-semibold border border-green-900 bg-green-500 rounded-full hover:bg-green-400 cursor-pointer'><lord-icon
                        src="https://cdn.lordicon.com/efxgwrkc.json"
                        trigger="hover"
                        colors="primary:">
                    </lord-icon> Save Password</button>
                </div>

                <div className=" w-full mx-auto overflow-x-auto">
                    <h2 className='text-xl text-center mx-auto font-bold'>Your Passwords</h2>
                    {allPassword.length === 0 ? (
                        <div className="font-bold text-xl text-center">No passwords to show</div>
                    ) : (
                        <table className="table-auto w-1/2 mx-auto rounded-xl overflow-hidden">
                            <thead className='bg-green-700 text-white'>
                                <tr>
                                    <th className='py-2 mx-auto'>Site</th>
                                    <th className='py-2 mx-auto'>Username</th>
                                    <th className='py-2 mx-auto'>Password</th>
                                    <th className='py-2 mx-auto'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-green-100'>
                                {allPassword.map((item, index) => (
                                    <tr key={index}>
                                        <td className='py-2 w-32 overflow-x-auto border border-white text-center'><a href={item.site} target='_blank'>{item.site}</a></td>
                                        <td className='py-2 w-32 overflow-x-auto border border-white text-center'>{item.username}</td>
                                        <td className='py-2 w-32 overflow-x-auto border border-white text-center'>{"*".repeat(item.password.length)}</td>
                                        <td className='py-2 w-32 overflow-x-auto border border-white text-center'>
                                            <div className='flex gap-2 md:gap-5 items-center justify-center'>

                                                {/* edit or delete wali buttons yeha hai  */}

                                                <span className=' hover:cursor-pointer'> <img onClick={() => handleEdit(item)} src="/public/icons/edit.svg" alt="Edit" /></span>
                                                <button onClick={() => handleDelete(item._id)} className=' hover:cursor-pointer'><lord-icon
                                                    src="https://cdn.lordicon.com/xyfswyxf.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </>
    )
}

export default Main
