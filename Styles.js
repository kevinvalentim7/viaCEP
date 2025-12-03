import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
    backgroundColor: 'green',
  },

  logo: {
    resizeMode: 'cover',
    width: '95%',
    height: 90,
    marginBottom: 50,
    marginLeft: 10,
  },

  logoArea: {
    marginBottom: 50,
    alignItems: 'center'
  },

  inputCep: {
    marginTop: 30,
    marginBottom: 20,
    padding: 8,
    backgroundColor: '#FFF',
    borderRadius: 5,
  },

  viewArea: {
    backgroundColor: '#98FB98',
    padding: 15,
  },

  subText: {
    fontSize: 14,
    marginTop: 20,
  },

  btn: {
    marginTop: 20,
  }
});

export default styles;
