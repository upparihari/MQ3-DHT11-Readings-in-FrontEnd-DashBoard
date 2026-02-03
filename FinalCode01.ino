#include <WiFi.h>
#include <WebServer.h>
#include "DHT.h"

#define DHTPIN 4
#define DHTTYPE DHT11
#define MQ3_PIN 34

const char* ssid = "U.Hari";
const char* password = "powerhouse";

WebServer server(80);
DHT dht(DHTPIN, DHTTYPE);

void handleData() {
  float temp = dht.readTemperature();
  int gas = analogRead(MQ3_PIN);
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "application/json",
    "{ \"temperature\": " + String(temp) +
    ", \"gas\": " + String(gas) + " }"
  );
}

void setup() {
  Serial.begin(115200);
  dht.begin();

  WiFi.begin(ssid, password);
  Serial.print("Connecting");

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nConnected");
  Serial.println(WiFi.localIP());

  server.on("/data", handleData);
  server.begin();
  Serial.println("HTTP server started");
}

void loop() {
  server.handleClient();
}
