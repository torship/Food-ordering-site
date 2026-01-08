import React, { useState, useEffect } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const Add = ({url}) => {

  const [Image, setImage] = useState(null)
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Salad"
  })
  const [submitting, setSubmitting] = useState(false)

    const onChangeHandler=(e)=>{
        const name = e.target.name;
        const value = e.target.value;
        setData(data=>({...data,[name]:value}));
    }

    const onSubmitHandler = async (event) => {
      event.preventDefault()

      if (!Image) {
        alert('Please select an image before submitting')
        return
      }

      const formData = new FormData()
      formData.append('image', Image)
      formData.append('name', data.name)
      formData.append('description', data.description)
      formData.append('price', Number(data.price))
      formData.append('category', data.category)

      setSubmitting(true)
      try {
        const response = await axios.post(`${url}/api/food/add`, formData)
        if (response?.data?.success) {
          setData({ name: "", description: "", price: "", category: "Salad" })
          setImage(null)
          toast.success(response.data.message)
          // optionally show a success message or set a state
        } else {
          // handle unexpected response
          toast.error(response?.data?.message || 'Failed to add item')
        }
      } catch (err) {
        console.error(err)
        alert('Error uploading item. See console for details.')
      } finally {
        setSubmitting(false)
      }
    }

    useEffect(() => {
      console.log(data);
    }, [data])
  return (
    <div className='add'> 
      <form   className="flex-col" onSubmit={onSubmitHandler}>
         <div className="add-img-upload flex-col">
            <p>Upload Image</p>
      <label htmlFor="image" className="upload-label">
        <img src={Image ? URL.createObjectURL(Image) : assets.upload_area} alt="" />
      </label>
      <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' hidden required />

         </div>

         <div className="add-product-name flex-col">
            <p>Product Name</p>
            <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Type here'/>
         </div>

          <div className="add-product-description flex-col">
            <p>Product description</p>
            <textarea onChange={onChangeHandler} value={data.description} name="description" id="description" rows="6" placeholder='write content here'></textarea>
         </div>


            <div className="add-category-price">
              <div className="add-category flex-col">
                   <p>Select </p>
                     <select onChange={onChangeHandler} value={data.category} name="category" id="category" required>
                        <option value="Salad">Salad</option>
                        <option value="Rolls">Rolls</option>
                        <option value="Deserts">Deserts</option>
                        <option value="Sandwich">Sandwich</option>
                        <option value="Cake">Cake</option>
                        <option value="Pure Veg">Pure Veg</option>
                        <option value="Pasta">Pasta</option>
                        <option value="Noodles">Noodles</option>
                     </select>   
               </div>   
                <div className="add-price flex-col">
                    <p>Product Price</p>
                    <input onChange={onChangeHandler} value={data.price} type="number" name="price" placeholder='Type here' required/>
                </div>
         </div>
         <button type='submit' className='add-btn' disabled={submitting}>{submitting ? 'Adding...' : 'Add'}</button>
      </form>
    </div>
  )
}

export default Add