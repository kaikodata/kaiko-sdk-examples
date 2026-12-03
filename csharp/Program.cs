using Google.Protobuf.WellKnownTypes;
using Grpc.Net.Client;
using Grpc.Core;
using KaikoSdk;
using KaikoSdk.Stream.AggregatesOHLCVV1;
using KaikoSdk.Stream.AggregatesVWAPV1;
using KaikoSdk.Stream.AggregatedQuoteV2;
using KaikoSdk.Stream.AggregatesSpotExchangeRateV2;
using KaikoSdk.Stream.AggregatesDirectExchangeRateV2;
using KaikoSdk.Stream.DerivativesInstrumentMetricsV1;
using KaikoSdk.Stream.MarketUpdateV1;
using KaikoSdk.Stream.IndexV1;
using KaikoSdk.Stream.IndexMultiAssetsV1;
using KaikoSdk.Stream.IndexForexRateV1;
using KaikoSdk.Stream.IvSviParameterV1;
using KaikoSdk.Stream.TradesV1;
using KaikoSdk.Stream.ExoticIndicesV1;
using KaikoSdk.Stream.ConstantDurationIndicesV1;
using KaikoSdk.Stream.CompositeIndicesV1;
using KaikoSdk.Stream.StakingRatesV1;
using KaikoSdk.Stream.IndexOBRateV1;
using KaikoSdk.Stream.IndexAggregatedOBV1;
using KaikoSdk.Core;
using System;
using System.Threading;
using System.Threading.Tasks;

// Run with `dotnet run -p:StartupObject=TestSdk.Program` or `dotnet run`
namespace TestSdk
{
    class Program
    {
        static async Task Main(string[] args)
        {
            // Setup authentication
            var pass = Environment.GetEnvironmentVariable("KAIKO_API_KEY") ?? "1234"; // Put your api key here

            var channelOptions = new GrpcChannelOptions { Credentials = Program.CreateAuthenticatedChannel(pass) };
            GrpcChannel channel = GrpcChannel.ForAddress("https://gateway-v0-grpc.kaiko.ovh", channelOptions);

            // trades
            await tradesRequest(channel);

            // market update
            await marketUpdateRequest(channel);

            // ohlcv
            await ohlcvRequest(channel);

            // vwap
            await vwapRequest(channel);

            // index rates
            await indexRatesRequest(channel);

            // index multi asset
            await indexMultiAssetRequest(channel);

            // index forex rate
            await indexForexRateRequest(channel);

            // aggregated quote
            await aggregatedQuoteRequest(channel);

            // spot exchange rate
            await aggregatesSpotExchangeRateRequest(channel);

            // spot direct exchange rate
            await aggregatesSpotDirectExchangeRateRequest(channel);

            // iv svi parameters
            await ivSviParametersRequest(channel);

            // derivatives instrument metrics
            await derivativesInstrumentMetrics(channel);

            // exotic indices
            await exoticIndicesV1(channel);

            // constant duration indices
            await constantDurationIndicesV1(channel);

            // composite indices
            await compositeIndicesV1(channel);

            // staking rates
            await stakingRatesV1(channel);

            // order-book rates
            await indexOBRateRequest(channel);

            // order-book rates replay
            await indexOBRateReplayRequest(channel);

            // aggregated order book
            await indexAggregatedOBRequest(channel);

            // aggregated order book replay
            await indexAggregatedOBReplayRequest(channel);

            channel.ShutdownAsync().Wait();
        }

        private static ChannelCredentials CreateAuthenticatedChannel(string token)
        {
            var interceptor = CallCredentials.FromInterceptor((context, metadata) =>
            {
                if (!string.IsNullOrEmpty(token))
                {
                    metadata.Add("Authorization", $"Bearer {token}");
                }
                return Task.CompletedTask;
            });

            return ChannelCredentials.Create(new SslCredentials(), interceptor);
        }

        private static async Task tradesRequest(GrpcChannel channel)
        {
            var clientt = new StreamTradesServiceV1.StreamTradesServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(5));

            // Create a streaming trades request with SDK
            try
            {
                var req = new StreamTradesRequestV1
                {
                    // Globbing patterns are also supported on all fields. See http://sdk.kaiko.com/#instrument-selection for all supported patterns
                    InstrumentCriteria = new InstrumentCriteria
                    {
                        Code = "btc-usd",
                        Exchange = "cbse",
                        InstrumentClass = "spot"
                    }
                };
                var reply = clientt.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 3)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task marketUpdateRequest(GrpcChannel channel)
        {
            var clientmu = new StreamMarketUpdateServiceV1.StreamMarketUpdateServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcemu = new CancellationTokenSource();
            sourcemu.CancelAfter(TimeSpan.FromSeconds(5));

            // Create a streaming market update request with SDK
            try
            {
                var req = new StreamMarketUpdateRequestV1
                {
                    // Globbing patterns are also supported on all fields. See http://sdk.kaiko.com/#instrument-selection for all supported patterns
                    InstrumentCriteria = new InstrumentCriteria
                    {
                        Code = "*",
                        Exchange = "krkn",
                        InstrumentClass = "spot"
                    },
                    Commodities = { StreamMarketUpdateCommodity.SmucTrade }
                };
                var reply = clientmu.Subscribe(req, null, null, sourcemu.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 3)
                    {
                        sourcemu.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task ohlcvRequest(GrpcChannel channel)
        {
            var clientohlcv = new StreamAggregatesOHLCVServiceV1.StreamAggregatesOHLCVServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourceohlcv = new CancellationTokenSource();
            sourceohlcv.CancelAfter(TimeSpan.FromSeconds(5));

            // Create a streaming ohlcv request with SDK
            try
            {
                var req = new StreamAggregatesOHLCVRequestV1
                {
                    InstrumentCriteria = new InstrumentCriteria
                    {
                        Code = "*",
                        Exchange = "cbse",
                        InstrumentClass = "spot"
                    },
                    Aggregate = "1s"
                };
                var reply = clientohlcv.Subscribe(req, null, null, sourceohlcv.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 3)
                    {
                        sourceohlcv.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task vwapRequest(GrpcChannel channel)
        {
            var clientvwap = new StreamAggregatesVWAPServiceV1.StreamAggregatesVWAPServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcevwap = new CancellationTokenSource();
            sourcevwap.CancelAfter(TimeSpan.FromSeconds(5));

            // Create a streaming vwap request with SDK
            try
            {
                var req = new StreamAggregatesVWAPRequestV1
                {
                    InstrumentCriteria = new InstrumentCriteria
                    {
                        Code = "*",
                        Exchange = "binc",
                        InstrumentClass = "spot"
                    },
                    Aggregate = "1s"
                };
                var reply = clientvwap.Subscribe(req, null, null, sourcevwap.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 3)
                    {
                        sourcevwap.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task indexRatesRequest(GrpcChannel channel)
        {
            var client = new StreamIndexServiceV1.StreamIndexServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourceindex = new CancellationTokenSource();
            sourceindex.CancelAfter(TimeSpan.FromSeconds(5));

            // Create a streaming index request with SDK
            try
            {
                var req = new StreamIndexServiceRequestV1
                {
                    IndexCode = "KK_BRR_BTCUSD",
                };
                var reply = client.Subscribe(req, null, null, sourceindex.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 3)
                    {
                        sourceindex.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task indexMultiAssetRequest(GrpcChannel channel)
        {
            var client = new StreamIndexMultiAssetsServiceV1.StreamIndexMultiAssetsServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourceindex = new CancellationTokenSource();
            sourceindex.CancelAfter(TimeSpan.FromSeconds(5));

            // Create a streaming index request with SDK
            try
            {
                var req = new StreamIndexMultiAssetsServiceRequestV1
                {
                    IndexCode = "KT15",
                };
                var reply = client.Subscribe(req, null, null, sourceindex.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 3)
                    {
                        sourceindex.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task indexForexRateRequest(GrpcChannel channel)
        {
            var client = new StreamIndexForexRateServiceV1.StreamIndexForexRateServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourceindex = new CancellationTokenSource();
            sourceindex.CancelAfter(TimeSpan.FromSeconds(5));

            // Create a streaming index request with SDK
            try
            {
                var req = new StreamIndexForexRateServiceRequestV1
                {
                    IndexCode = "KK_BRR_BTCUSD_EUR",
                };
                var reply = client.Subscribe(req, null, null, sourceindex.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 3)
                    {
                        sourceindex.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task aggregatedQuoteRequest(GrpcChannel channel)
        {
            var client = new StreamAggregatedQuoteServiceV2.StreamAggregatedQuoteServiceV2Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming aggregated quote request with SDK
            try
            {
                // Globbing patterns are also supported on all fields. See http://sdk.kaiko.com/#instrument-selection for all supported patterns
                var req = new StreamAggregatedQuoteRequestV2
                {
                    InstrumentClass = "spot",
                    Code = "btc-usd"
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task aggregatesSpotExchangeRateRequest(GrpcChannel channel)
        {
            var client = new StreamAggregatesSpotExchangeRateV2ServiceV1.StreamAggregatesSpotExchangeRateV2ServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming spot exchange rate request with SDK
            try
            {
                var req = new StreamAggregatesSpotExchangeRateV2RequestV1
                {
                    Assets = new Assets { Base = "btc", Quote = "usd" },
                    Window = Duration.FromTimeSpan(TimeSpan.FromSeconds(10)),
                    UpdateFrequency = Duration.FromTimeSpan(TimeSpan.FromSeconds(2))
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task aggregatesSpotDirectExchangeRateRequest(GrpcChannel channel)
        {
            var client = new StreamAggregatesSpotDirectExchangeRateV2ServiceV1.StreamAggregatesSpotDirectExchangeRateV2ServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming spot direct exchange rate request with SDK
            try
            {
                var req = new StreamAggregatesDirectExchangeRateV2RequestV1
                {
                    Assets = new Assets { Base = "btc", Quote = "usd" },
                    Window = Duration.FromTimeSpan(TimeSpan.FromSeconds(10)),
                    UpdateFrequency = Duration.FromTimeSpan(TimeSpan.FromSeconds(2))
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task ivSviParametersRequest(GrpcChannel channel)
        {
            var client = new StreamIvSviParametersServiceV1.StreamIvSviParametersServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming spot direct exchange rate request with SDK
            try
            {
                var req = new StreamIvSviParametersRequestV1
                {
                    Assets = new Assets { Base = "btc", Quote = "usd" },
                    Exchanges = "drbt",
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task derivativesInstrumentMetrics(GrpcChannel channel)
        {
            var client = new StreamDerivativesInstrumentMetricsServiceV1.StreamDerivativesInstrumentMetricsServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming spot direct exchange rate request with SDK
            try
            {
                var req = new StreamDerivativesInstrumentMetricsRequestV1
                {
                    InstrumentCriteria = new InstrumentCriteria
                    {
                        Exchange = "*",
                        InstrumentClass = "perpetual-future",
                        Code = "btc-usd"
                    },
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task exoticIndicesV1(GrpcChannel channel)
        {
            var client = new StreamExoticIndicesServiceV1.StreamExoticIndicesServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming spot direct exchange rate request with SDK
            try
            {
                var req = new StreamExoticIndicesServiceRequestV1
                {
                    IndexCode = "KT10TCUSD"
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task constantDurationIndicesV1(GrpcChannel channel)
        {
            var client = new StreamConstantDurationIndicesServiceV1.StreamConstantDurationIndicesServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming spot direct exchange rate request with SDK
            try
            {
                var req = new StreamConstantDurationIndicesServiceRequestV1
                {
                    IndexCode = "<YOUR_INDEX_CODE>"
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task compositeIndicesV1(GrpcChannel channel)
        {
            var client = new StreamCompositeIndicesServiceV1.StreamCompositeIndicesServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming composite indices request with SDK
            try
            {
                var req = new StreamCompositeIndicesServiceRequestV1
                {
                    IndexCode = "<YOUR_INDEX_CODE>"
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        // Staking rates are published once a day, so we query with the
        // SicDailyFixing commodity and an interval covering the desired window.
        private static async Task stakingRatesV1(GrpcChannel channel)
        {
            var client = new StreamStakingRatesServiceV1.StreamStakingRatesServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming staking rates request with SDK
            try
            {
                var end = DateTimeOffset.UtcNow;
                var start = end.AddHours(-48);

                var req = new StreamStakingRatesServiceRequestV1
                {
                    IndexCode = "<YOUR_INDEX_CODE>",
                    Commodities = { StreamIndexCommodity.SicDailyFixing },
                    Interval = new DataInterval
                    {
                        StartTime = Timestamp.FromDateTimeOffset(start),
                        EndTime = Timestamp.FromDateTimeOffset(end)
                    }
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        // Order-book rates are computed from a consolidated order book (the "feed").
        // Request a rate by its code, and the book by its feed name, which each rate
        // message carries (SourceFeed).
        private static async Task indexOBRateRequest(GrpcChannel channel)
        {
            var client = new StreamIndexOBRateServiceV1.StreamIndexOBRateServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming order-book rates request with SDK
            try
            {
                var req = new StreamIndexOBRateRequestV1
                {
                    IndexCodes = { "<YOUR_OB_RATE_CODE>" },
                    Detail = false, // true also sends the calculation (parameters + grid): ~97-99% of the message
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task indexOBRateReplayRequest(GrpcChannel channel)
        {
            var client = new StreamIndexOBRateReplayServiceV1.StreamIndexOBRateReplayServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create an order-book rates replay request with SDK
            try
            {
                // Replays cover the last 48 hours: here, one minute ending one hour ago.
                var end = DateTimeOffset.UtcNow.AddHours(-1);
                var start = end.AddMinutes(-1);

                var req = new StreamIndexOBRateReplayRequestV1
                {
                    IndexCodes = { "<YOUR_OB_RATE_CODE>" },
                    Detail = false, // true also sends the calculation (parameters + grid): ~97-99% of the message
                    Interval = new DataInterval
                    {
                        StartTime = Timestamp.FromDateTimeOffset(start),
                        EndTime = Timestamp.FromDateTimeOffset(end)
                    }
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task indexAggregatedOBRequest(GrpcChannel channel)
        {
            var client = new StreamIndexAggregatedOBServiceV1.StreamIndexAggregatedOBServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create a streaming aggregated order book request with SDK
            try
            {
                var req = new StreamIndexAggregatedOBRequestV1
                {
                    FeedNames = { "<YOUR_FEED_NAME>" }
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }

        private static async Task indexAggregatedOBReplayRequest(GrpcChannel channel)
        {
            var client = new StreamIndexAggregatedOBReplayServiceV1.StreamIndexAggregatedOBReplayServiceV1Client(channel);

            // Setup runtime (run for few seconds or stop after receiving some results)
            var sourcet = new CancellationTokenSource();
            sourcet.CancelAfter(TimeSpan.FromSeconds(20));

            // Create an aggregated order book replay request with SDK
            try
            {
                // Replays cover the last 48 hours: here, one minute ending one hour ago.
                var end = DateTimeOffset.UtcNow.AddHours(-1);
                var start = end.AddMinutes(-1);

                var req = new StreamIndexAggregatedOBReplayRequestV1
                {
                    FeedNames = { "<YOUR_FEED_NAME>" },
                    Interval = new DataInterval
                    {
                        StartTime = Timestamp.FromDateTimeOffset(start),
                        EndTime = Timestamp.FromDateTimeOffset(end)
                    }
                };
                var reply = client.Subscribe(req, null, null, sourcet.Token);
                var stream = reply.ResponseStream;

                var i = 0;
                while (await stream.MoveNext())
                {
                    var response = stream.Current;
                    Console.WriteLine(response);

                    if (i > 4)
                    {
                        sourcet.Cancel();
                    }

                    i++;
                }
            }
            catch (RpcException e)
            {
                if (e.StatusCode != StatusCode.Cancelled)
                {
                    Console.WriteLine(e);
                }
            }
        }
    }
}


