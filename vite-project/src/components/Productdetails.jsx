import React from 'react'
// import PropTypes from 'prop-types'

// export const Productdetails = ({dname,dprice,ddesc}) => {
//   return (
//     <div>
//         {/* <h1>{dname}{dprice}</h1> */}
//     </div>
//   )
// }
// export default Productdetails



const Productdetails = ({name='kkkkkkk',age=23}) => {
  return (
    <div>Productdetails-{name}{age}</div>
  )
  
}



export default Productdetails
