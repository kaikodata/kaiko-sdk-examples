import * as grpc from '@grpc/grpc-js';

import { InstrumentCriteria } from '@kaiko-data/sdk-node/sdk/core/instrument_criteria_pb';
import { StreamAggregatesOHLCVRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregates_ohlcv_v1/request_pb';
import { StreamAggregatesOHLCVResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregates_ohlcv_v1/response_pb';
import {
    StreamAggregatesOHLCVServiceV1Client,
    StreamAggregatesVWAPServiceV1Client,
    StreamMarketUpdateServiceV1Client,
    StreamTradesServiceV1Client,
    StreamIndexServiceV1Client,
    StreamIndexMultiAssetsServiceV1Client,
    StreamIndexForexRateServiceV1Client,
    StreamAggregatedQuoteServiceV2Client,
    StreamAggregatesSpotExchangeRateV2ServiceV1Client,
    StreamAggregatesSpotDirectExchangeRateV2ServiceV1Client,
    StreamDerivativesInstrumentMetricsServiceV1Client,
    StreamIvSviParametersServiceV1Client,
    StreamExoticIndicesServiceV1Client,
    StreamAggregatedStatePriceServiceV1Client,
    StreamConstantDurationIndicesServiceV1Client,
    StreamCompositeIndicesServiceV1Client,
    StreamStakingRatesServiceV1Client,
    StreamIndexOBRateServiceV1Client,
    StreamIndexOBRateReplayServiceV1Client,
    StreamIndexAggregatedOBServiceV1Client,
    StreamIndexAggregatedOBReplayServiceV1Client
} from '@kaiko-data/sdk-node/sdk/sdk_grpc_pb';
import { StreamAggregatesVWAPRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregates_vwap_v1/request_pb';
import { StreamAggregatesVWAPResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregates_vwap_v1/response_pb';
import { StreamMarketUpdateRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/market_update_v1/request_pb';
import { StreamMarketUpdateResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/market_update_v1/response_pb';
import { StreamMarketUpdateCommodity } from '@kaiko-data/sdk-node/sdk/stream/market_update_v1/commodity_pb';
import { StreamTradesRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/trades_v1/request_pb';
import { StreamTradesResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/trades_v1/response_pb';
import { StreamIndexServiceRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/index_v1/request_pb';
import { StreamIndexServiceResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/index_v1/response_pb';
import { StreamIndexMultiAssetsServiceRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/index_multi_assets_v1/request_pb';
import { StreamIndexMultiAssetsServiceResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/index_multi_assets_v1/response_pb';
import { StreamIndexForexRateServiceRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/index_forex_rate_v1/request_pb';
import { StreamIndexForexRateServiceResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/index_forex_rate_v1/response_pb';
import { StreamConstantDurationIndicesServiceRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/constant_duration_indices_v1/request_pb';
import { StreamConstantDurationIndicesServiceResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/constant_duration_indices_v1/response_pb';
import { StreamCompositeIndicesServiceRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/composite_indices_v1/request_pb';
import { StreamCompositeIndicesServiceResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/composite_indices_v1/response_pb';
import { StreamStakingRatesServiceRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/staking_rates_v1/request_pb';
import { StreamStakingRatesServiceResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/staking_rates_v1/response_pb';
import { StreamIndexOBRateRequestV1, StreamIndexOBRateReplayRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/index_ob_rate_v1/request_pb';
import { StreamIndexOBRateResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/index_ob_rate_v1/response_pb';
import { StreamIndexAggregatedOBRequestV1, StreamIndexAggregatedOBReplayRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/index_aggregated_ob_v1/request_pb';
import { StreamIndexAggregatedOBResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/index_aggregated_ob_v1/response_pb';
import { StreamAggregatedQuoteRequestV2 } from '@kaiko-data/sdk-node/sdk/stream/aggregated_quote_v2/request_pb';
import { StreamAggregatedQuoteResponseV2 } from '@kaiko-data/sdk-node/sdk/stream/aggregated_quote_v2/response_pb';
import { StreamAggregatesSpotExchangeRateV2RequestV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregates_spot_exchange_rate_v2/request_pb';
import { StreamAggregatesDirectExchangeRateV2RequestV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregates_direct_exchange_rate_v2/request_pb';
import { StreamAggregatesDirectExchangeRateV2ResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregates_direct_exchange_rate_v2/response_pb';
import { StreamAggregatesSpotExchangeRateV2ResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregates_spot_exchange_rate_v2/response_pb';
import { Assets } from '@kaiko-data/sdk-node/sdk/core/assets_pb';
import { Duration } from 'google-protobuf/google/protobuf/duration_pb';
import { StreamDerivativesInstrumentMetricsRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/derivatives_instrument_metrics_v1/request_pb';
import { StreamDerivativesInstrumentMetricsResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/derivatives_instrument_metrics_v1/response_pb';
import { StreamIvSviParametersRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/iv_svi_parameters_v1/request_pb';
import { StreamIvSviParametersResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/iv_svi_parameters_v1/response_pb';
import { StreamExoticIndicesServiceRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/exotic_indices_v1/request_pb';
import { StreamExoticIndicesServiceResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/exotic_indices_v1/response_pb';
import { StreamAggregatedStatePriceRequestV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregated_state_price_v1/request_pb';
import { StreamAggregatedStatePriceResponseV1 } from '@kaiko-data/sdk-node/sdk/stream/aggregated_state_price_v1/response_pb';
import { StreamIndexCommodity } from '@kaiko-data/sdk-node/sdk/stream/index_v1/commodity_pb';
import { DataInterval } from '@kaiko-data/sdk-node/sdk/core/data_interval_pb';
import { Timestamp } from 'google-protobuf/google/protobuf/timestamp_pb';

const main = () => {

    // Setup authentication
    const token = process.env.KAIKO_API_KEY || '1234'; // Put your api key here
    const metaCallback = (_params: unknown, callback: (err: Error | null, metadata?: grpc.Metadata) => void) => {
        const meta = new grpc.Metadata();
        meta.add('Authorization', `Bearer ${token}`);
        callback(null, meta);
    };

    const channelCreds = grpc.credentials.createSsl() as any;
    const callCreds = grpc.credentials.createFromMetadataGenerator(metaCallback);
    const creds = grpc.credentials.combineCallCredentials(channelCreds, callCreds);

    // Create a request for streaming ohlcv with SDK
    ohlcvRequest(creds);

    // Create a request for streaming vwap with SDK
    vwapRequest(creds);

    // Create a request for streaming market updates with SDK
    marketUpdatesRequest(creds);

    // Create a request for streaming trades with SDK
    tradeRequest(creds);

    // Create a request for streaming index rates with SDK
    indexRateRequest(creds);

    // Create a request for streaming index rate fixing with SDK
    indexRateIndexFixingRequest(creds);

    // Create a request for streaming index forex rates with SDK
    indexForexRateRequest(creds);

    // Create a request for streaming index multi assets with SDK
    indexMultiAssetRequest(creds);

    // Create a request for stream aggregated quote with SDK
    aggregatedQuoteRequest(creds);

    // Create a request for stream spot exchange rate with SDK
    aggregatesSpotExchangeRateRequest(creds);

    // Create a request for stream spot direct exchange rate with SDK
    aggregatesSpotDirectExchangeRateRequest(creds);

    // Create a request for stream derivatives instrument metrics with SDK
    derivativesInstrumentMetricsRequest(creds);

    // Create a request for stream iv svi parameters with SDK
    ivSviParametersRequest(creds);

    // Create an exotic indices request with SDK
    exoticIndicesRequest(creds);

    // Create an aggregated state price request with SDK
    aggregatedStatePriceRequest(creds);

    // Create a constant duration indices request with SDK
    constantDurationIndicesRequest(creds);

    // Create a composite indices request with SDK
    compositeIndicesRequest(creds);

    // Create a staking rates request with SDK
    stakingRatesRequest(creds);

    // Create an order-book rate request with SDK
    indexOBRateRequest(creds);

    // Create an order-book rate replay request with SDK
    indexOBRateReplayRequest(creds);

    // Create an aggregated order book request with SDK
    indexAggregatedOBRequest(creds);

    // Create an aggregated order book replay request with SDK
    indexAggregatedOBReplayRequest(creds);
}

const ohlcvRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamAggregatesOHLCVServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamAggregatesOHLCVRequestV1();

    const criteria = new InstrumentCriteria();
    criteria.setExchange('cbse');
    criteria.setInstrumentClass('spot');
    criteria.setCode('*');

    request.setInstrumentCriteria(criteria);
    request.setAggregate('1s');

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamAggregatesOHLCVResponseV1) => {
        console.log(`[OHLCV] aggregate: ${response.getAggregate()}, code: ${response.getCode()}, close: ${response.getClose()}`);
        // console.log(response);
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[OHLCV] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const vwapRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamAggregatesVWAPServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamAggregatesVWAPRequestV1();

    const criteria = new InstrumentCriteria();
    criteria.setExchange('binc');
    criteria.setInstrumentClass('spot');
    criteria.setCode('*');

    request.setInstrumentCriteria(criteria);
    request.setAggregate('1s');

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamAggregatesVWAPResponseV1) => {
        console.log(`[VWAP] aggregate: ${response.getAggregate()}, code: ${response.getCode()}, price: ${response.getPrice()}`);
        // console.log(response);
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[VWAP] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const marketUpdatesRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamMarketUpdateServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamMarketUpdateRequestV1();

    const criteria = new InstrumentCriteria();
    // Globbing patterns are also supported on all fields. See http://sdk.kaiko.com/#instrument-selection for all supported patterns
    criteria.setExchange('krkn');
    criteria.setInstrumentClass('spot');
    criteria.setCode('*');

    request.setInstrumentCriteria(criteria);
    request.addCommodities(StreamMarketUpdateCommodity.SMUC_TRADE);

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamMarketUpdateResponseV1) => {
        console.log(`[MARKET UPDATE] commodity: ${response.getCommodity()}, code: ${response.getCode()}, price: ${response.getPrice()}`);
        // console.log(response);
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[MARKET UPDATE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const tradeRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamTradesServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamTradesRequestV1();

    const criteria = new InstrumentCriteria();
    // Globbing patterns are also supported on all fields. See http://sdk.kaiko.com/#instrument-selection for all supported patterns
    criteria.setExchange('cbse');
    criteria.setInstrumentClass('spot');
    criteria.setCode('*');

    request.setInstrumentCriteria(criteria);

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamTradesResponseV1) => {
        console.log(`[TRADE] code: ${response.getCode()}, price: ${response.getPrice()}`);
        // console.log(response);
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[TRADE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const indexRateRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIndexServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIndexServiceRequestV1();

    request.setIndexCode("KK_BRR_BTCUSD");

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIndexServiceResponseV1) => {
        console.log(`[INDEX_RATE] indexCode: ${response.getIndexCode()}, commodity: ${response.getCommodity()}, price: ${response.getPercentagesList()?.map((e) => e.getPrice())}`);
        // console.log(response);
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[INDEX_RATE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const indexRateIndexFixingRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIndexServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIndexServiceRequestV1();


    const start = new Timestamp()
    start.fromDate(new Date(Date.now() - 48 * 3600 * 1000)); // 48 hours ago

    const end = new Timestamp()
    end.fromDate(new Date()); // now

    const dt = new DataInterval();
    dt.setStartTime(start);
    dt.setEndTime(end);

    request.setIndexCode("KK_RFR_CHILLGUYUSD_SGP");
    request.setInterval(dt);
    
    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIndexServiceResponseV1) => {
        console.log(`[INDEX_RATE] indexCode: ${response.getIndexCode()}, commodity: ${response.getCommodity()}, price: ${response.getPercentagesList()?.map((e) => e.getPrice())}`);
        // console.log(response);
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[INDEX_RATE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const indexMultiAssetRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIndexMultiAssetsServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIndexMultiAssetsServiceRequestV1();

    request.setIndexCode("KT15");

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIndexMultiAssetsServiceResponseV1) => {
        console.log(`[MULTI_INDEX] indexCode: ${response.getIndexCode()}, commodity: ${response.getCommodity()}, price: ${response.getPrice()}`);
        // console.log(response);
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[MULTI_INDEX] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const indexForexRateRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIndexForexRateServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIndexForexRateServiceRequestV1();

    request.setIndexCode("KK_BRR_BTCUSD_EUR");

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIndexForexRateServiceResponseV1) => {
        console.log(`[INDEX_FOREX_RATE] indexCode: ${response.getIndexCode()}, commodity: ${response.getCommodity()}, price: ${response.getPrice()}`);
        // console.log(response);
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[INDEX_FOREX_RATE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const aggregatedQuoteRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamAggregatedQuoteServiceV2Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamAggregatedQuoteRequestV2();

    // Globbing patterns are also supported on all fields. See http://sdk.kaiko.com/#instrument-selection for all supported patterns
    request.setInstrumentClass("spot");
    request.setCode("btc-usd");

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamAggregatedQuoteResponseV2) => {
        const value = response.getVetted();
        if (value) {
            console.log(`[AGGREGATED QUOTE] code: ${response.getCode()}, price: ${JSON.stringify(value.getPrice())}, volume: ${JSON.stringify(value.getVolume())}`);
        }
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[AGGREGATED QUOTE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const aggregatesSpotExchangeRateRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamAggregatesSpotExchangeRateV2ServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamAggregatesSpotExchangeRateV2RequestV1();

    const assets = new Assets();
    assets.setBase("btc");
    assets.setQuote("usd");

    request.setAssets(assets);
    request.setWindow(new Duration().setSeconds(10));
    request.setUpdateFrequency(new Duration().setSeconds(2));

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamAggregatesSpotExchangeRateV2ResponseV1) => {
        const value = response.getPrice();
        if (value) {
            console.log(`[SPOT EXCHANGE RATE] code: ${response.getAssets()}, price: ${JSON.stringify(value)}}`);
        }
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[SPOT EXCHANGE RATE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const aggregatesSpotDirectExchangeRateRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamAggregatesSpotDirectExchangeRateV2ServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamAggregatesDirectExchangeRateV2RequestV1();

    const assets = new Assets();
    assets.setBase("btc");
    assets.setQuote("usd");

    request.setAssets(assets);
    request.setWindow(new Duration().setSeconds(10));
    request.setUpdateFrequency(new Duration().setSeconds(2));

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamAggregatesDirectExchangeRateV2ResponseV1) => {
        const value = response.getPrice();
        if (value) {
            console.log(`[SPOT DIRECT EXCHANGE RATE] code: ${response.getAssets()}, price: ${JSON.stringify(value)}}`);
        }
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[SPOT DIRECT EXCHANGE RATE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const derivativesInstrumentMetricsRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamDerivativesInstrumentMetricsServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamDerivativesInstrumentMetricsRequestV1();

    const criteria = new InstrumentCriteria();
    criteria.setExchange('*');
    criteria.setInstrumentClass('perpetual-future');
    criteria.setCode('btc-usd');

    request.setInstrumentCriteria(criteria);

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamDerivativesInstrumentMetricsResponseV1) => {
        const value = response.getValue();
        if (value) {
            console.log(`[DERIVATIVES INSTRUMENT METRICS] commodity: ${response.getCommodity()}, value: ${JSON.stringify(value)}}`);
        }
        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[DERIVATIVES INSTRUMENT METRICS] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const ivSviParametersRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIvSviParametersServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIvSviParametersRequestV1();

    const assets = new Assets();
    assets.setBase('btc');
    assets.setQuote('usd');

    request.setAssets(assets);
    request.setExchanges("drbt");

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIvSviParametersResponseV1) => {
        console.log(`[IV SVI PARAMETERS] value: ${JSON.stringify(response.toObject())}}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[IV SVI PARAMETERS] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const exoticIndicesRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamExoticIndicesServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamExoticIndicesServiceRequestV1();

    request.setIndexCode("KT10TCUSD")
    request.setCommoditiesList([StreamIndexCommodity.SIC_REAL_TIME])

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamExoticIndicesServiceResponseV1) => {
        console.log(`[EXOTIC INDICE] value: ${JSON.stringify(response.toObject())}}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[EXOTIC INDICE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const constantDurationIndicesRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamConstantDurationIndicesServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamConstantDurationIndicesServiceRequestV1();

    request.setIndexCode("<YOUR_INDEX_CODE>")

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamConstantDurationIndicesServiceResponseV1) => {
        console.log(`[CONSTANT DURATION INDICE] value: ${JSON.stringify(response.toObject())}}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[CONSTANT DURATION INDICE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const compositeIndicesRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamCompositeIndicesServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamCompositeIndicesServiceRequestV1();

    request.setIndexCode("<YOUR_INDEX_CODE>")

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamCompositeIndicesServiceResponseV1) => {
        console.log(`[COMPOSITE INDICE] value: ${JSON.stringify(response.toObject())}}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[COMPOSITE INDICE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const aggregatedStatePriceRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamAggregatedStatePriceServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamAggregatedStatePriceRequestV1();

    request.setAssetsList(["ageur", "oeth"]) // Globbing patterns are also supported: ["*"] will subscribe to all assets

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamAggregatedStatePriceResponseV1) => {
        console.log(`[AGGREGATED STATE PRICE] value: ${JSON.stringify(response.toObject())}}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[AGGREGATED STATE PRICE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

// Staking rates are published once a day, so we query with the
// SIC_DAILY_FIXING commodity and an interval covering the desired window.
const stakingRatesRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamStakingRatesServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamStakingRatesServiceRequestV1();

    const start = new Timestamp()
    start.fromDate(new Date(Date.now() - 48 * 3600 * 1000)); // 48 hours ago

    const end = new Timestamp()
    end.fromDate(new Date()); // now

    const dt = new DataInterval();
    dt.setStartTime(start);
    dt.setEndTime(end);

    request.setIndexCode("<YOUR_INDEX_CODE>")
    request.setCommoditiesList([StreamIndexCommodity.SIC_DAILY_FIXING])
    request.setInterval(dt);

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamStakingRatesServiceResponseV1) => {
        console.log(`[STAKING RATES] value: ${JSON.stringify(response.toObject())}}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[STAKING RATES] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

// Order-book rates are computed from a consolidated order book (the "feed").
// Request a rate by its code, and the book it is computed from by its feed name:
// the feed name is in each rate message (source_feed).
const indexOBRateRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIndexOBRateServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIndexOBRateRequestV1();

    request.setIndexCodesList(["<YOUR_OB_RATE_CODE>"]);
    request.setDetail(false); // true also sends the calculation (parameters + grid): ~97-99% of the message

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIndexOBRateResponseV1) => {
        console.log(`[INDEX OB RATE] value: ${JSON.stringify(response.toObject())}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[INDEX OB RATE] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

// Replay one minute of order-book rates, one hour ago.
const indexOBRateReplayRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIndexOBRateReplayServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIndexOBRateReplayRequestV1();

    // Replays cover the last 48 hours.
    const endDate = new Date(Date.now() - 3600 * 1000); // 1 hour ago
    const startDate = new Date(endDate.getTime() - 60 * 1000); // 1 minute before end

    const start = new Timestamp()
    start.fromDate(startDate);

    const end = new Timestamp()
    end.fromDate(endDate);

    const dt = new DataInterval();
    dt.setStartTime(start);
    dt.setEndTime(end);

    request.setIndexCodesList(["<YOUR_OB_RATE_CODE>"]);
    request.setDetail(false); // true also sends the calculation (parameters + grid): ~97-99% of the message
    request.setInterval(dt);

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIndexOBRateResponseV1) => {
        console.log(`[INDEX OB RATE REPLAY] value: ${JSON.stringify(response.toObject())}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[INDEX OB RATE REPLAY] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

const indexAggregatedOBRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIndexAggregatedOBServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIndexAggregatedOBRequestV1();

    request.setFeedNamesList(["<YOUR_FEED_NAME>"]);

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIndexAggregatedOBResponseV1) => {
        console.log(`[INDEX AGGREGATED OB] value: ${JSON.stringify(response.toObject())}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[INDEX AGGREGATED OB] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

// Replay one minute of the aggregated order book, one hour ago.
const indexAggregatedOBReplayRequest = (creds: grpc.CallCredentials): void => {
    const client = new StreamIndexAggregatedOBReplayServiceV1Client('gateway-v0-grpc.kaiko.ovh:443', creds as any);
    const request = new StreamIndexAggregatedOBReplayRequestV1();

    // Replays cover the last 48 hours.
    const endDate = new Date(Date.now() - 3600 * 1000); // 1 hour ago
    const startDate = new Date(endDate.getTime() - 60 * 1000); // 1 minute before end

    const start = new Timestamp()
    start.fromDate(startDate);

    const end = new Timestamp()
    end.fromDate(endDate);

    const dt = new DataInterval();
    dt.setStartTime(start);
    dt.setEndTime(end);

    request.setFeedNamesList(["<YOUR_FEED_NAME>"]);
    request.setInterval(dt);

    // Run the request and get results
    const call = client.subscribe(request);

    let count = 0;
    call.on('data', (response: StreamIndexAggregatedOBResponseV1) => {
        console.log(`[INDEX AGGREGATED OB REPLAY] value: ${JSON.stringify(response.toObject())}`);

        count++;
        if (count >= 5) {
            call.cancel();
        }
    });

    call.on('end', () => {
        console.log('[INDEX AGGREGATED OB REPLAY] Stream ended')
    });

    call.on('error', (error: grpc.ServiceError) => {
        if (error.code === grpc.status.CANCELLED) { return; }
        console.error(error);
    })
}

main();
