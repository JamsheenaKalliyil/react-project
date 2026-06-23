





export const loadStudent=()=>{
    try {
        return JSON.parse(localStorage.getItem("students"))
    } catch (error) {
         console.log(error)
        return []
       
    }
}
export const loadAdmin=()=>{
    try {
        return JSON.parse(localStorage.getItem('admin'))
    } catch (error) {
       console.log(error) 
       return null
    }
}
export const loadUser=()=>{
    try {
        return JSON.parse(localStorage.getItem('user'))
    } catch (error) {
       console.log(error) 
       return []
    }
}

export const loadAttendance=()=>{
    try {
        return JSON.parse(localStorage.getItem('attendance'))
    } catch (error) {
       console.log(error) 
       return []
    }
}