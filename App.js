// import { Provider } from 'react-redux';
// import { MyProvider } from './src/Context/MyContext';
// import RootNavigator from './src/navigation/rootNavigation';
// import { store } from './src/srore';

// export default function App() {
//   return (
//     <Provider store={store}>
//       <MyProvider>
//         <RootNavigator />
//       </MyProvider>

//     </Provider>
//   );
// }


import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CRICKET_DATA_STRINGS } from './src/Utils/Const';
import AUS_FLAG from './src/assets/images/aus.png';
import INDIAN_FLAG from './src/assets/images/india.png';


const App = () => {


  const CRICKET_DATA = {
    "match": {
      "teams": ["India", "Australia"],
      "venue": "Wankhede Stadium, Mumbai",
      "date": "2025-09-24",
      "toss": {
        "winner": "Australia",
        "decision": "bowl"
      },
      "result": {
        "winner": "Australia",
        "margin": "4 wickets"
      },
      "innings": [
        {
          "team": "India",
          "runs": 250,
          "wickets": 8,
          "overs": 50,
          "extras": {
            "byes": 2,
            "legByes": 5,
            "wides": 6,
            "noBalls": 1,
            "penalty": 0,
            "total": 14
          },
          "batting": [
            { "name": "Rohit Sharma", "runs": 75, "balls": 60, "fours": 8, "sixes": 2, "status": "c Smith b Starc" },
            { "name": "Shubman Gill", "runs": 30, "balls": 40, "fours": 3, "sixes": 0, "status": "run out (Labuschagne)" },
            { "name": "Virat Kohli", "runs": 45, "balls": 55, "fours": 4, "sixes": 0, "status": "b Cummins" },
            { "name": "Shreyas Iyer", "runs": 20, "balls": 35, "fours": 2, "sixes": 0, "status": "lbw Zampa" },
            { "name": "KL Rahul (wk)", "runs": 35, "balls": 50, "fours": 3, "sixes": 1, "status": "c Carey b Hazlewood" },
            { "name": "Hardik Pandya", "runs": 18, "balls": 25, "fours": 1, "sixes": 0, "status": "b Starc" },
            { "name": "Ravindra Jadeja", "runs": 12, "balls": 15, "fours": 1, "sixes": 0, "status": "c Green b Cummins" },
            { "name": "Jasprit Bumrah", "runs": 5, "balls": 10, "fours": 0, "sixes": 0, "status": "not out" },
            { "name": "Mohammed Shami", "runs": 2, "balls": 5, "fours": 0, "sixes": 0, "status": "not out" }
          ],
          "bowling": [
            { "name": "Starc", "overs": 10, "maidens": 1, "runs": 45, "wickets": 3, "wides": 2, "noBalls": 0 },
            { "name": "Cummins", "overs": 10, "maidens": 0, "runs": 50, "wickets": 2, "wides": 1, "noBalls": 0 },
            { "name": "Hazlewood", "overs": 10, "maidens": 0, "runs": 40, "wickets": 1, "wides": 2, "noBalls": 0 },
            { "name": "Zampa", "overs": 10, "maidens": 0, "runs": 55, "wickets": 1, "wides": 1, "noBalls": 1 },
            { "name": "Green", "overs": 10, "maidens": 0, "runs": 50, "wickets": 1, "wides": 0, "noBalls": 0 }
          ],
          "fallOfWickets": [
            { "wicket": 1, "score": "60/1", "over": "10.4", "batsman": "Shubman Gill" },
            { "wicket": 2, "score": "120/2", "over": "22.1", "batsman": "Rohit Sharma" },
            { "wicket": 3, "score": "150/3", "over": "30.5", "batsman": "Virat Kohli" },
            { "wicket": 4, "score": "175/4", "over": "35.2", "batsman": "Shreyas Iyer" },
            { "wicket": 5, "score": "210/5", "over": "42.3", "batsman": "KL Rahul" },
            { "wicket": 6, "score": "225/6", "over": "45.1", "batsman": "Hardik Pandya" },
            { "wicket": 7, "score": "240/7", "over": "47.4", "batsman": "Ravindra Jadeja" },
            { "wicket": 8, "score": "245/8", "over": "49.0", "batsman": "Unknown" }
          ]
        },
        {
          "team": "Australia",
          "runs": 251,
          "wickets": 6,
          "overs": 48.2,
          "extras": {
            "byes": 1,
            "legByes": 3,
            "wides": 4,
            "noBalls": 0,
            "penalty": 0,
            "total": 8
          },
          "batting": [
            { "name": "David Warner", "runs": 90, "balls": 80, "fours": 10, "sixes": 1, "status": "not out" },
            { "name": "Travis Head", "runs": 15, "balls": 25, "fours": 2, "sixes": 0, "status": "c Rahul b Shami" },
            { "name": "Steve Smith", "runs": 60, "balls": 70, "fours": 5, "sixes": 1, "status": "c Rahul b Bumrah" },
            { "name": "Labuschagne", "runs": 20, "balls": 30, "fours": 2, "sixes": 0, "status": "b Jadeja" },
            { "name": "Glenn Maxwell", "runs": 30, "balls": 20, "fours": 3, "sixes": 1, "status": "c Kohli b Bumrah" },
            { "name": "Cameron Green", "runs": 10, "balls": 15, "fours": 1, "sixes": 0, "status": "lbw Kuldeep" },
            { "name": "Alex Carey (wk)", "runs": 8, "balls": 12, "fours": 0, "sixes": 0, "status": "c Rohit b Shami" }
          ],
          "bowling": [
            { "name": "Bumrah", "overs": 10, "maidens": 2, "runs": 40, "wickets": 2, "wides": 1, "noBalls": 0 },
            { "name": "Shami", "overs": 10, "maidens": 1, "runs": 45, "wickets": 2, "wides": 1, "noBalls": 0 },
            { "name": "Jadeja", "overs": 10, "maidens": 0, "runs": 50, "wickets": 1, "wides": 0, "noBalls": 0 },
            { "name": "Kuldeep Yadav", "overs": 9, "maidens": 0, "runs": 55, "wickets": 1, "wides": 1, "noBalls": 0 },
            { "name": "Hardik Pandya", "overs": 9.2, "maidens": 0, "runs": 60, "wickets": 0, "wides": 1, "noBalls": 0 }
          ],
          "fallOfWickets": [
            { "wicket": 1, "score": "35/1", "over": "6.2", "batsman": "Travis Head" },
            { "wicket": 2, "score": "120/2", "over": "23.5", "batsman": "Steve Smith" },
            { "wicket": 3, "score": "160/3", "over": "31.1", "batsman": "Labuschagne" },
            { "wicket": 4, "score": "200/4", "over": "38.4", "batsman": "Glenn Maxwell" },
            { "wicket": 5, "score": "225/5", "over": "43.0", "batsman": "Cameron Green" },
            { "wicket": 6, "score": "240/6", "over": "46.5", "batsman": "Alex Carey" }
          ]
        }
      ]
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Runs every 5 seconds");
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.mainView}>
      <ScrollView style={styles.subView}>
        <Text style={styles.matchResultTextStyle}>{CRICKET_DATA_STRINGS.MATCH_RESULT}</Text>
        <Text style={styles.smallTextStyle}>{CRICKET_DATA?.match?.teams?.join(CRICKET_DATA_STRINGS.VS)} </Text>
        <View style={styles.smallDivider} />
        <Text style={styles.smallTextStyle}>{CRICKET_DATA_STRINGS.VENUE}{CRICKET_DATA?.match?.venue} , {CRICKET_DATA_STRINGS.DATE}{CRICKET_DATA?.match?.date} </Text>
        <View style={styles.smallDivider} />
        <Text style={styles.smallTextStyle}>{CRICKET_DATA_STRINGS.TOSS}{CRICKET_DATA?.match?.toss?.winner} {CRICKET_DATA_STRINGS.WON_TOSS_AND_DECIDED_TO} {CRICKET_DATA?.match?.toss?.decision} {CRICKET_DATA_STRINGS.FIRST}</Text>
        <View style={styles.smallDivider} />
        <Text style={styles.xxLBoldTextStyle}>{CRICKET_DATA?.match?.result?.winner} {CRICKET_DATA_STRINGS.WON_BY} {CRICKET_DATA?.match?.result?.margin}</Text>
        <View style={styles.smallDivider} />
        <View style={styles.flexView}>
          <Image source={INDIAN_FLAG} style={styles.flagImageStyle} />
          <Text style={styles.xLBoldTextStyle}>{CRICKET_DATA?.match?.innings[0]?.runs} / {CRICKET_DATA?.match?.innings[0]?.wickets}</Text>
        </View>
        <View style={styles.flexView}>
          <Image source={AUS_FLAG} style={styles.flagImageStyle} />
          <Text style={styles.xLBoldTextStyle}>{CRICKET_DATA?.match?.innings[1]?.runs} / {CRICKET_DATA?.match?.innings[1]?.wickets}</Text>
        </View>
        <View>
          <View style={styles.battingFlexView} >
            <View style={styles.namContainerWidth}>
              <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.NAME}</Text>

            </View>
            <View style={styles.widith}>
              <Text style={[styles.smallBoldTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.RUNS}</Text>
            </View>
            <View style={styles.widith}>
              <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.BALLS}</Text>
            </View>
            <View style={styles.widithOneTen}>
              <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.FOURS}</Text>
            </View>
            <View style={styles.widithOneTen}>
              <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.SIX}</Text>
            </View>
          </View>
          <View style={styles.dividerLine} />
          {
            CRICKET_DATA?.match?.innings[0]?.batting?.map((item, index) => {
              return (
                <View key={item?.name}>
                  <View style={styles.battingFlexView} >
                    <View style={styles.namContainerWidth}>
                      <Text style={[styles.smallTextStyle, { margin: 5 }]} numberOfLines={1}>{item?.name}</Text>
                      <Text style={[styles.smallTextStyle]} numberOfLines={1}>{item?.status}</Text>
                    </View>
                    <View style={styles.widith}>
                      <Text style={[styles.smallBoldTextStyle, styles.textMargin]} numberOfLines={1}>{item?.runs}</Text>
                    </View>
                    <View style={styles.widith}>
                      <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{item?.balls}</Text>
                    </View>
                    <View style={styles.widithOneTen}>
                      <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{item?.fours}</Text>
                    </View>
                    <View style={styles.widithOneTen}>
                      <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{item?.sixes}</Text>
                    </View>
                  </View>
                  <View style={styles.dividerLine} />
                </View>
              )
            })
          }
        </View>
        <View style={styles.largeDivider} />
        <View style={styles.largeDivider} />
        <View>
          <View style={styles.battingFlexView} >
            <View style={styles.namContainerWidth}>
              <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.NAME}</Text>

            </View>
            <View style={styles.widith}>
              <Text style={[styles.smallBoldTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.RUNS}</Text>
            </View>
            <View style={styles.widith}>
              <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.BALLS}</Text>
            </View>
            <View style={styles.widithOneTen}>
              <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.FOURS}</Text>
            </View>
            <View style={styles.widithOneTen}>
              <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{CRICKET_DATA_STRINGS.SIX}</Text>
            </View>
          </View>


          {
            CRICKET_DATA?.match?.innings[1]?.batting?.map((item, index) => {
              return (
                <View key={item?.name}>
                  <View style={styles.battingFlexView} >
                    <View style={styles.namContainerWidth}>
                      <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{item?.name}</Text>
                      <Text style={[styles.smallTextStyle]} numberOfLines={1}>{item?.status}</Text>
                    </View>
                    <View style={styles.widith}>
                      <Text style={[styles.smallBoldTextStyle, styles.textMargin]} numberOfLines={1}>{item?.runs}</Text>
                    </View>
                    <View style={styles.widith}>
                      <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{item?.balls}</Text>
                    </View>
                    <View style={styles.widithOneTen}>
                      <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{item?.fours}</Text>
                    </View>
                    <View style={styles.widithOneTen}>
                      <Text style={[styles.smallTextStyle, styles.textMargin]} numberOfLines={1}>{item?.sixes}</Text>
                    </View>
                  </View>
                  <View style={styles.dividerLine} />
                </View>
              )
            })
          }
        </View>
        <View style={styles.largeDivider} />
      </ScrollView>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10
  },
  subView: {
    marginTop: 50
  },
  matchResultTextStyle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
    textAlign: "center",
    textDecorationLine: "underline"
  },
  largeTextStyle: {
    fontSize: 16,
    color: "#000000",
  },
  smallDivider: {
    height: 5
  },
  smallTextStyle: {
    fontSize: 12,
    color: "#000000",
  },
  mediumTextStyle: {
    fontSize: 14,
    color: "#000000",
  },
  xLTextStyle: {
    fontSize: 16,
    color: "#000000",
  },
  xxLTextStyle: {
    fontSize: 18,
    color: "#000000",
  },
  xxxLTextStyle: {
    fontSize: 20,
    color: "#000000",
  },
  smallBoldTextStyle: {
    fontSize: 12,
    color: "#000000",
    fontWeight: "bold"
  },
  mediumBoldTextStyle: {
    fontSize: 14,
    color: "#000000",
    fontWeight: "bold"
  },
  xLBoldTextStyle: {
    fontSize: 16,
    color: "#000000",
    fontWeight: "bold"
  },
  xxLBoldTextStyle: {
    fontSize: 18,
    color: "#000000",
    fontWeight: "bold"
  },
  xxxLBoldTextStyle: {
    fontSize: 20,
    color: "#000000",
    fontWeight: "bold"
  },
  flagImageStyle: {
    height: 35,
    width: 35,
    resizeMode: "contain",
    marginRight: 15
  },
  flexView: {
    flexDirection: "row",
    alignItems: "center",
  },
  battingFlexView: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%"
  },
  namContainerWidth: { width: "40%" },
  dividerLine: {
    borderBottomWidth: 0.5,
    borderColor: "#000000",
    width: "100%",
    margin: 5
  },
  largeDivider: {
    height: 30
  },
  widith: { width: "15%" },
  widithOneTen: {
    width: "10%"
  },
  textMargin: { margin: 5 }

})