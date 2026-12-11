export class CreateCategoryDTO{
    private name:string;
    private description:string;

    private constructor(
        name:string,
        description:string
    ){
        this.name = name;
        this.description = description;
    }

    public static create(obj: unknown){
        if(!obj){
            throw new Error('data cannot be empty');
        }

        if (typeof obj !== 'object') {
            throw new Error('invalid data');
        }

        const {name, description} = obj as Record<string, unknown>;

        if(!name || typeof name !== 'string' || !name.trim() || name.trim().length > 255){
            throw new Error('name is requiered');
        }

        if(!description || typeof description != 'string' || !description.trim()) {
            throw new Error('description is requiered');
        }

        return new CreateCategoryDTO(name, description)
    }

}