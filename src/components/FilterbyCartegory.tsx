import { categories } from "../data/categories";
import { useBudget } from "../hooks/useBudget";


export default function FilterbyCartegory() {

const {dispatch} = useBudget()

const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch({type:'app-filter-category', payload:{id: e.target.value}})
}

  return (
    <div className="bg-white shadow-lg rounded-lg p-10 ">
        <form >
        <div className="flex felx-col md:items-center gap-5">
        <label htmlFor="category"> Filtrar Gastos</label>
        <select 
        id="categoy"
        className="bg-slate-100 p-3 flex-1 rounded"
        onChange={handleChange}>
        
            <option value="">--Todas las Categorías--</option>
            {categories.map(category =>(
                <option
                    value ={category.id}
                    key={category.id}
                    >{category.name}
                </option>
                
            ))}
        </select>
            
        </div>
        </form>
    </div>
  )
}
