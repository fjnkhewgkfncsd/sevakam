import {db} from '../config/firebase.js';
class ServiceService {
    static async getServiceById(id){
        const serviceSnap = await db.collection('services').doc(id).get();
        return {data: serviceSnap.exists ? serviceSnap.data() : null};
    }

    static async getServiceByCategoryId(categoryId){
        const servicesSnap = await db.collection('services').where('categoryId', '==', categoryId).get();
        return {data : servicesSnap.docs ?? null};
    }

    static async getPupolarServices(){
        const servicesSnap = await db.collection('services').where('active', '==', true).orderBy('completedCount', 'desc').limit(10).get();
        return {data : servicesSnap.docs ?? null};
    }
}

export default ServiceService;