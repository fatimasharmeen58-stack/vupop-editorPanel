import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dotenv from "dotenv";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // server: {
  //   proxy: {
  //     "/maps/api": {
  //       target: "https://maps.googleapis.com",
  //       changeOrigin: true,
  //       rewrite: (path) => path.replace(/^\/maps\/api/, "/maps/api"),
  //     },
  //   },
  // },
  // define:{
  //   'process.env.VITE_REACT_APP_API':JSON.stringify(process.env.VITE_REACT_APP_API)
  // }
  // server: {
  //   proxy: {
  //     '/api': {
  //       target: 'https://backend.vupop.io/',
  //       changeOrigin: true,
  //       rewrite: (path) => path.replace(/^\/api/, ''),
  //     },
  //   },
  // },
});
