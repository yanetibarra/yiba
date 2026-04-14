interface UrlService {
    webappBaseUrl(): string;
    statelessEndpointBaseUrl(): string;
    getSupportUrl(): string;
    emailDomainsSupportUrl(): string;
    modSamlSetupSupportUrl(): string | null | undefined;
}
export type { UrlService as default };
