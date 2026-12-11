export class CategoryResponseDTO{
    private constructor(
        private id:number,
        private name:string,
        private description:string
    ){}

    public static create(obj:unknown){
        if(!obj || typeof obj !== 'object'){
            throw new Error('invalid data')
        }
        const {id, name, description} = obj as Record<string, unknown>
        
        if(!id || typeof id !== 'number' || id < 0){
            throw new Error('id is requiered');
        }

        if(!name || typeof name !== 'string' || !name.trim() || name.trim().length > 255){
            throw new Error('name is requiered');
        }

        if(!description || typeof description != 'string' || !description.trim()) {
            throw new Error('description is requiered');
        }

        return new CategoryResponseDTO(id, name, description)
    }
}