import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput } from 'react-native';

export default function App() {
  return (
    //Columna
    <View style={styles.container}>
     <Image
      source={require('./assets/chef3.jpg')}
      style={styles.imageBackground}
     />

      <View style={styles.logoContainer}>
        <Image
          source={require('./assets/logo.png')}
          style={styles.logoImage}
      />
        <Text style={styles.logoText}>FOOD APP</Text>

      </View>

      <View style={ styles.form}>
        
        <Text style={styles.formText}>INGRESAR</Text>

        <View style={styles.formInput}>
          <Image
            style={styles.formIcon}
            source={require('./assets/email.png')}
          />
          <TextInput
            style={styles.formTextInput}
            placeholder='Correo electrónico'
            keyboardType='email-address'
          />
        </View>
      
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  imageBackground: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
    bottom: '30%'
  },
  form: {
    width: '100%',
    height: '40%',
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 30
  },
  formText: {
    fontWeight: 'bold',
    fontSize: 16
  },
  formIcon:{
    width: 25,
    height:25,
    marginTop:5
  },
  formInput:{
    flexDirection: 'row',
    marginTop: 30
  },
  logoContainer:{
    position: 'absolute',
    alignSelf: 'center',
    top: '15%'
  },
  logoImage:{
    width: 100,
    height: 100
  },
  logoText:{
    color: 'white',
    textAlign: 'center',
    fontSize: 20,
    marginTop: 10,
    fontWeight: 'bold'
  },
  formTextInput:{
    flex:1,
    borderBottomWidth: 1,
    borderBottomColor: '#AAAAAA',
    marginLeft: 15
  }
});
