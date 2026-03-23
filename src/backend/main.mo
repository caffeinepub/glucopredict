import Time "mo:core/Time";
import Float "mo:core/Float";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Int "mo:core/Int";

actor {
  type Prediction = {
    pregnancies : Nat;
    glucose : Float;
    bloodPressure : Float;
    skinThickness : Float;
    insulin : Float;
    bmi : Float;
    diabetesPedigreeFunction : Float;
    age : Nat;
    prediction : Text;
    probability : Float;
    riskLevel : Text;
    timestamp : Time.Time;
  };

  module Prediction {
    public func compareByTimestampDescending(p1 : Prediction, p2 : Prediction) : Order.Order {
      Int.compare(p2.timestamp, p1.timestamp);
    };
  };

  type SummaryStats = {
    averageProbability : Float;
    lowRiskCount : Nat;
    mediumRiskCount : Nat;
    highRiskCount : Nat;
    totalPredictions : Nat;
  };

  let predictions = Map.empty<Nat, Prediction>();
  var nextId = 0;

  func getPredictionInternal(id : Nat) : Prediction {
    switch (predictions.get(id)) {
      case (null) { Runtime.trap("Prediction not found") };
      case (?prediction) { prediction };
    };
  };

  public shared ({ caller }) func submitPrediction(p : Prediction) : async Nat {
    let newPrediction : Prediction = {
      p with
      timestamp = Time.now();
    };
    predictions.add(nextId, newPrediction);
    let currentId = nextId;
    nextId += 1;
    currentId;
  };

  public query ({ caller }) func getPrediction(id : Nat) : async Prediction {
    getPredictionInternal(id);
  };

  public query ({ caller }) func getAllPredictions() : async [Prediction] {
    predictions.values().toArray().sort(Prediction.compareByTimestampDescending);
  };

  public query ({ caller }) func getTotalCount() : async Nat {
    predictions.size();
  };

  public query ({ caller }) func getSummaryStats() : async SummaryStats {
    let allPredictions = predictions.values().toArray();
    let totalCount = allPredictions.size();
    if (totalCount == 0) {
      return {
        averageProbability = 0.0;
        lowRiskCount = 0;
        mediumRiskCount = 0;
        highRiskCount = 0;
        totalPredictions = 0;
      };
    };

    var totalProbability = 0.0;
    var lowRiskCount = 0;
    var mediumRiskCount = 0;
    var highRiskCount = 0;

    for (p in allPredictions.values()) {
      totalProbability += p.probability;
      switch (p.riskLevel) {
        case ("Low") { lowRiskCount += 1 };
        case ("Medium") { mediumRiskCount += 1 };
        case ("High") { highRiskCount += 1 };
        case (_) {};
      };
    };

    {
      averageProbability = totalProbability / totalCount.toFloat();
      lowRiskCount;
      mediumRiskCount;
      highRiskCount;
      totalPredictions = totalCount;
    };
  };

  public query ({ caller }) func getPredictionsByRiskLevel(riskLevel : Text) : async [Prediction] {
    predictions.values().toArray().filter(
      func(p) {
        Text.equal(p.riskLevel, riskLevel);
      }
    ).sort(Prediction.compareByTimestampDescending);
  };
};
