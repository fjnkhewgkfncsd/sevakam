import ProviderService from "../services/provider.services.js";
import { notFound, ok,internalServerError} from '../utils/response.util.js';

class ProviderController {
    static async getProviderData(req, res){
        try {
            const providerDoc = await ProviderService.getProviderData(req.user.uid);
            if(!providerDoc.data){
                return notFound(res, "Provider data not found");
            }
            return ok(res, providerDoc.data, "Provider data retrieved successfully");
        } catch (error) {
            return internalServerError(res, "Failed to retrieve provider data");
        }
    }
}
export default ProviderController;