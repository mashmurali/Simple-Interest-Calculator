import { Button, Stack, TextField } from '@mui/material'
import './App.css'
import { useState } from 'react'



function App() {
  const [interest, setInterest] = useState(0)
  const [principle, setPrinciple] = useState(0)
  const [Rate, setRate] = useState(0)
  const [year, setYear] = useState(0)


  const [invalidPrinciple, setInvalidPrinciple] = useState(false)
  const [invalidRate, setInvalidRate] = useState(false)
  const [invalidYear, setInvalidYear] = useState(false)

  const validateInputs = (inputTag) => {
    const { name, value } = inputTag;
    console.log(name, value)
    // console.log(!!value.match(/^[0-9]*.?[0-9]+$/));
    // console.log(!!value.match(/^\d*.??\d+$/));
    if (name == "Principle") {
      setPrinciple(value)
      if (!!value.match(/^\d*\.?\d+$/)) {
        setInvalidPrinciple(false)
      } else {
        setInvalidPrinciple(true)
      }
    };

    if (name == "Rate") {
      setRate(value)
      if (!!value.match(/^\d*\.?\d+$/)) {
        setInvalidRate(false)
      } else {
        setInvalidRate(true)
      }
    };


    if (name == "Year") {
      setYear(value)
      if (!!value.match(/^\d*\.?\d+$/)) {
        setInvalidYear(false)
      } else {
        setInvalidYear(true)
      }
    };

    
  }
  const handleCalculate =(e)=>{
    e.preventDefault()
    if(principle && Rate && year) {
      setInterest(principle*Rate*year/100)
    }else {
      alert("please fill all the form")
    }
  }

    const handleReset = ()=>{
      setInterest(0)
      setPrinciple(0)
      setRate(0)
      setYear(0)
      setInvalidPrinciple(false)
      setInvalidRate(false)
      setInvalidYear(false)
    }


  return (
    <>
      <div style={{ width: "100%", minHeight: "100vh" }} className='d-flex justify-content-center align-items-center bg-dark text-center'>
        <div style={{ width: "600px" }} className='bg-light rounded p-5'>
          <h3>Simple interest</h3>
          <p>Calculate your simple interest Easily!</p>
          <div className='bg-warning p-3 text-light text-center rounded'>
            <h3>₹{interest}</h3>
            <p className='fw-bolder'>Total simple interest</p>
          </div>
          <form className='mt-5'>
            {/* principle */}
            <div className='mb-3'>
              <TextField className='w-100' id="outlined-basic" label="₹ Principle" variant="outlined"
                onChange={(e) => validateInputs(e.target)}
                name='Principle'

                value={principle || ""}
              />
            </div>
            {/* {invalid principle} */}
            {
              invalidPrinciple && <div className='mb-3 text-danger fw-bolder'>
                invalid principle Amount!!
              </div>
            }
            {/* rate */}
            <div className='mb-3'>
              <TextField className='w-100' id="outlined-basic" label="₹ Rate of interest" variant="outlined"
                onChange={(e) => validateInputs(e.target)}
                name="Rate"
                value={Rate || ""}
              />
            </div>
            {/* {invalid Rate} */}
            {
              invalidRate && <div className='mb-3 text-danger fw-bolder'>
                invalid Amount!!
              </div>
            }
            {/* year */}
            <div className='mb-3'>
              <TextField className='w-100' id="outlined-basic" label="₹ Year" variant="outlined"
                onChange={(e) => validateInputs(e.target)}
                name='Year'
                value={year || ""}
                
              />
            </div>
            {/* {invalid Year} */}
            {
              invalidYear && <div className='mb-3 text-danger fw-bolder'>
                invalid Year!!
              </div>
            }
            <Stack direction={'row'} spacing={2}>
              <Button className='bg-dark' style={{ width: "50%", height: "70px" }} variant="contained"
                disabled={invalidPrinciple || invalidYear || invalidYear}
                onClick={handleCalculate}
                type="submit"

              >
                  CALCULATE
              </Button>
              <Button className='bg-dark' style={{ width: "50%", height: "70px" }} variant="outlined"
              onClick={handleReset}
              >
                RESET
              </Button>
            </Stack>

          </form>
        </div>
      </div>
    </>
  )
}

export default App
