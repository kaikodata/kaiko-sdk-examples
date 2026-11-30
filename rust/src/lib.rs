use tonic::metadata::{Ascii, MetadataValue};
use tonic::transport::{Channel, ClientTlsConfig};

pub async fn new_channel() -> Result<(Channel, MetadataValue<Ascii>), Box<dyn std::error::Error>> {
    let tls = ClientTlsConfig::new().with_enabled_roots();

    let channel = Channel::from_static("https://gateway-v0-grpc.kaiko.ovh:443")
        .tls_config(tls)?
        .connect()
        .await?;

    let token: MetadataValue<_> = std::env::var("KAIKO_API_KEY")
        .map(|api_key| format!("Bearer {}", api_key).parse())
        .map_err(|_| "KAIKO_API_KEY environment variable not set")??;

    Ok((channel, token))
}
