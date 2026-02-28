import { ConfigService } from '@nestjs/config';
import { FullCatalog } from '../catalog/catalog.data';
export declare class WhatsappService {
    private readonly config;
    private readonly logger;
    private readonly phoneNumber;
    private readonly apiUrl;
    private readonly apiToken;
    constructor(config: ConfigService);
    buildOrderMessage(order: any, catalog: FullCatalog, verifiedTotal: number): string;
    generateLink(messageText: string): string;
    sendViaCloudApi(to: string, messageText: string): Promise<boolean>;
}
