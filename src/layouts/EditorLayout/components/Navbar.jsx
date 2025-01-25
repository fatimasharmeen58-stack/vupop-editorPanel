import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import axios from "../../../axios";
import { useParams } from "react-router-dom";
import { useEditors } from "../../../Context/EditorContext";

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const editorId = localStorage.getItem("editorId");
  const { id } = useParams();
  const logo = localStorage.getItem("managerLogo");
  const { managerLogo } = useEditors();

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <nav className="top-0 z-50 w-full bg-secondary">
        <div className="px-3 py-3 lg:px-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start rtl:justify-end">
              <button
                data-drawer-target="logo-sidebar"
                data-drawer-toggle="logo-sidebar"
                aria-controls="logo-sidebar"
                type="button"
                className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              >
                <span className="sr-only">Open sidebar</span>
                <svg
                  className="w-6 h-6"
                  aria-hidden="true"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clipRule="evenodd"
                    fillRule="evenodd"
                    d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
                  ></path>
                </svg>
              </button>
              <Link to="https://vupop.io" className="flex px-3 ms-2 md:me-24">
                <img src="/images/Logo.svg" className="w-28" alt="" />
              </Link>
            </div>
            <div className="flex items-center gap-4">
              {/* <div className="flex items-center ms-3">
                <div>
                  <button
                    type="button"
                    onClick={openModal}
                    className="bg-primary font-medium rounded-sm text-sm px-5 py-1.5 capitalize"
                  >
                    Share
                  </button>

                  {isModalOpen && (
                    <div
                      tabIndex="-1"
                      aria-hidden="true"
                      className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50"
                    >
                      <div className="relative p-4 w-full max-w-2xl max-h-full">
                        <div className="relative rounded-md shadow bg-secondary border border-gray-400">
                          <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                            <h3 className="text-lg tracking-wider dark:text-white">
                              Invite
                            </h3>
                            <button
                              type="button"
                              onClick={closeModal}
                              className="bg-transparent text-white hover:text-primary rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
                            >
                              <svg
                                className="w-3 h-3"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 14"
                              >
                                <path
                                  stroke="currentColor"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                                />
                              </svg>
                              <span className="sr-only">Close modal</span>
                            </button>
                          </div>
                          <div className="p-4 md:p-7 space-y-4">
                            {isSent ? (
                              <div className="flex items-center justify-center">
                                <div className="flex flex-col items-center">
                                  <img
                                    className="w-24 h-24"
                                    src="/images/InviteSend.svg"
                                  />
                                  <p className="font-League_Spartan text-primary mt-2 text-lg font-semibold">
                                    Invite Sent!
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between gap-4 pt-5 pb-12">
                                <input
                                  type="text"
                                  placeholder="Type email of the invite"
                                  className="flex-1 p-1 outline outline-1 bg-transparent outline-primary rounded-sm text-white px-3 font-League_Spartan text-sm placeholder:text-white"
                                />
                                <button
                                  type="button"
                                  onClick={() => setIsSent(true)}
                                  className="bg-primary font-medium rounded-sm text-sm px-5 py-1.5 capitalize"
                                >
                                  Send Invite
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div
                  className="z-50 hidden my-4 text-base list-none bg-white divide-y divide-gray-100 rounded shadow dark:bg-gray-700 dark:divide-gray-600"
                  id="dropdown-user"
                >
                  <div className="px-4 py-3" role="none">
                    <p
                      className="text-sm text-gray-900 dark:text-white"
                      role="none"
                    >
                      Neil Sims
                    </p>
                    <p
                      className="text-sm font-medium text-gray-900 truncate dark:text-gray-300"
                      role="none"
                    >
                      neil.sims@flowbite.com
                    </p>
                  </div>
                  <ul className="py-1" role="none">
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white"
                        role="menuitem"
                      >
                        Dashboard
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white"
                        role="menuitem"
                      >
                        Settings
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white"
                        role="menuitem"
                      >
                        Earnings
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white"
                        role="menuitem"
                      >
                        Sign out
                      </a>
                    </li>
                  </ul>
                </div>
              </div> */}

              <ProfileMenu managerLogo={managerLogo} id={id} logo={logo} />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
