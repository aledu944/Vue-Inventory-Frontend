import { DollarSign, Home, Layers, Package2, Users } from "lucide-vue-next";



export const sidebarMenuItems = [
    {
        title: 'Dashboard',
        url: '/admin',
        icon: Home
    },
    {
        title: 'Categorías',
        url: '/admin/categories',
        icon: Layers
    },
    {
        title: 'Productos',
        url: '/admin/products',
        icon: Package2
    },
    {
        title: 'Usuarios',
        url: '/admin/users',
        icon: Users
    },
    {
        title: 'Órdenes',
        url: '/admin/orders',
        icon: DollarSign
    }
]