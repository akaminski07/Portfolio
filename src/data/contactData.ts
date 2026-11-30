export interface ContactData {
    id: string;
    colSpan: string;
    type: string;
    required: boolean;
    label?: string;
    inputClass?: string;
    placeholder?: string;

}

export const contactData: ContactData[] = [
    {
        id: 'name',
        colSpan: 'col-lg-6',
        label: 'Name',
        type: 'text',
        required: false,
    },
    {
        id: 'email',
        colSpan: 'col-lg-6',
        label: 'E-mail address',
        type: 'email',
        required: true,
    },
    {
        id: 'message',
        colSpan: 'col-lg-12',
        label: 'Message',
        type: 'textarea',
        required: true,
    },
]

