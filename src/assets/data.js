import p1_img from '../assets/p1.webp'
import p2_img from '../assets/p2.webp'
import p3_img from '../assets/p3.jpg'
import p4_img from '../assets/p4.jpg'



let data_product= [
     {
            id: 1,
            name: "Kurti",
            category: "women",
            image: p1_img,
            new_price: 399,
            old_price: 599
        },
    
        { id: 2, name: "Jeans", category: "men", image:p2_img, new_price: 569, old_price: 798 },
        { id: 3, name: "Saree", category: "women", image:p3_img, new_price: 1199, old_price: 1499 },
        { id: 4, name: "Jacket", category: "men", image: p4_img, new_price: 689, old_price: 899 }
]

export default data_product;