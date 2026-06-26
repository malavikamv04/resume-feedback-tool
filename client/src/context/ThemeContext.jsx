import {
createContext,
useState
} from "react";

export const ThemeContext =
createContext();

export const ThemeProvider=({
children
})=>{

const [dark,setDark]=
useState(false);

return(

<ThemeContext.Provider
value={{dark,setDark}}>

<div className={
dark
?"dark bg-gray-900 text-white"
:"bg-gray-100"
}>

{children}

</div>

</ThemeContext.Provider>

)

}