# This is a code example. Configure your parameters below #

from __future__ import print_function
from datetime import datetime, timedelta, timezone
import logging
import os
from google.protobuf.timestamp_pb2 import Timestamp
import grpc
from google.protobuf.json_format import MessageToJson
from kaikosdk import sdk_pb2_grpc
from kaikosdk.stream.index_ob_rate_v1 import request_pb2 as pb_index_ob_rate

# Order-book rates are computed from a consolidated order book (the "feed").
# Request a rate by its code, and the book it is computed from by its feed name:
# the feed name is in each rate message (source_feed).
def index_ob_rate_request(channel: grpc.Channel):
    try:
        # start of date configuration: replays cover the last 48 hours #
        start = Timestamp()
        start.FromDatetime(datetime.now(timezone.utc) - timedelta(hours=1, minutes=1))
        end = Timestamp()
        end.FromDatetime(datetime.now(timezone.utc) - timedelta(hours=1))
        # end of date configuration #

        stub = sdk_pb2_grpc.StreamIndexOBRateReplayServiceV1Stub(channel)
        responses = stub.Subscribe(pb_index_ob_rate.StreamIndexOBRateReplayRequestV1(
            index_codes = ["<YOUR_OB_RATE_CODE>"],
            detail = False,  # True also sends the calculation (parameters + grid): ~97-99% of the message
            interval={
                'start_time': start,
                'end_time': end
            }
        ))
        for response in responses:
            # for debug purpose only, don't use MessageToJson in the reading loop in production
            print("Received message %s" % (MessageToJson(response, always_print_fields_with_no_presence=True)))
    except grpc.RpcError as e:
        print(e.details(), e.code())

def run():
    credentials = grpc.ssl_channel_credentials(root_certificates=None)
    call_credentials = grpc.access_token_call_credentials(os.environ['KAIKO_API_KEY'])
    composite_credentials = grpc.composite_channel_credentials(credentials, call_credentials)
    channel = grpc.secure_channel('gateway-v0-grpc.kaiko.ovh', composite_credentials)
    index_ob_rate_request(channel)

if __name__ == '__main__':
    logging.basicConfig()
    run()
