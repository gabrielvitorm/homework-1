import React, { Component } from 'react';
import { Alert, Button, Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default class Index extends Component {
  mostrarMensagem = () => {
    Alert.alert('Bem-vindo ao meu app! | HOMEWORK 1 FEITO!');
  };

  render() {
    return (
      <SafeAreaView>
        <StatusBar />

        <View>
          <Image  />

          <Text>Gabriel Chaves</Text>
          <Text>Estudante de Sistemas para Internet</Text>
          <Text>
            "A vida é dura pra quem é mole" by Meu pai
          </Text>

          <View>
            <Button title="Clique aqui" onPress={this.mostrarMensagem} />
          </View>
        </View>
      </SafeAreaView>
    );
  }
}
